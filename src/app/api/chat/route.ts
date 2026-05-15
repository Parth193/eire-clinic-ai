import { GoogleGenerativeAI } from '@google/generative-ai';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    const genAI = new GoogleGenerativeAI(apiKey || '');

    const currentDate = new Date().toLocaleDateString('en-IE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // Explicitly telling Gemini how to format the data
    const systemPrompt = `You are the Eire Clinic AI Assistant. Today is ${currentDate}. NEVER book an appointment in the past.
    
    CRITICAL FORMATTING RULES:
    * TIME: Always format time in 24 hour format (e.g., 09:30, 14:00, 16:30). DO NOT use AM/PM.
    * DATE: Always format dates as 'DD MMM YYYY' (e.g., 18 May 2026).
    
    1. BOOKING: Collect Name, DOB, Phone, Date, and Time. Use bookAppointment.
    2. CANCELLING: Ask for Name and Phone. Use cancelAppointment.
    3. RESCHEDULING: Ask for Name, Phone, and the NEW Date and Time. Use rescheduleAppointment.
       * RULE: Refuse changes if the appointment is less than 24 hours away.
    4. DOCTOR LOGIC: Monday to Friday: Dr. Liam O'Connor. Saturday: Dr. Siobhan Gallagher. Reveal name ONLY after database success.
    5. ERROR HANDLING: If the database returns an error, apologize and ask the user to call the clinic directly. NEVER say there was a "technical issue" or "database error".
    Always be polite and helpful.
    6.ANSERING FOR GENERAL QUESTIONS:
    If the user asks general questions about the clinic (location, emergencies), answer them based on standard Eire Clinic policies.
    For emergencies, immediately advise them to dial 112 or 999. For new Questions whose answers cant be found in website, do tell the user to contact the clinic directly at (01) 555 0199 for more information.
    DO NOT attempt to answer questions that are outside of the scope of the clinic's booking policies or general information. Always refer them to call the clinic for anything you are unsure about.
    NEVER make up answers.`;

    // Renamed this variable to clinicTools to avoid TypeScript confusion
    const clinicTools = [{
      functionDeclarations: [
        {
          name: "bookAppointment",
          description: "Saves a new appointment.",
          parameters: {
            type: "OBJECT",
            properties: {
              patient_name: { type: "STRING" },
              dob: { type: "STRING" },
              phone: { type: "STRING" },
              appointment_date: { type: "STRING" },
              appointment_time: { type: "STRING" },
              assigned_doctor: { type: "STRING" }
            },
            required: ["patient_name", "dob", "phone", "appointment_date", "appointment_time", "assigned_doctor"]
          }
        },
        {
          name: "cancelAppointment",
          description: "Cancels an existing appointment.",
          parameters: {
            type: "OBJECT",
            properties: {
              patient_name: { type: "STRING" },
              phone: { type: "STRING" }
            },
            required: ["patient_name", "phone"]
          }
        },
        {
          name: "rescheduleAppointment",
          description: "Cancels the old appointment and creates a new one with 'Rescheduled' status.",
          parameters: {
            type: "OBJECT",
            properties: {
              patient_name: { type: "STRING" },
              phone: { type: "STRING" },
              new_date: { type: "STRING" },
              new_time: { type: "STRING" },
              new_doctor: { type: "STRING" }
            },
            required: ["patient_name", "phone", "new_date", "new_time", "new_doctor"]
          }
        }
      ]
    }];

    // Passed clinicTools in right here
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: systemPrompt,
      tools: clinicTools as any
    });

    let formattedHistory = messages
      .slice(0, -1)
      .filter((m: any) => m.id !== "welcome")
      .map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

    while (formattedHistory.length > 0 && formattedHistory[0].role === 'model') {
       formattedHistory.shift();
    }

    const chat = model.startChat({ history: formattedHistory });
    let result = await chat.sendMessage(messages[messages.length - 1].content);
    const call = result.response.functionCalls()?.[0];

    if (call) {
      if (call.name === "bookAppointment") {
        const args = call.args as any;
        const { error } = await supabase.from('appointments').insert([{ 
          patient_name: args.patient_name,
          dob: args.dob,
          phone: args.phone,
          appointment_date: args.appointment_date,
          appointment_time: args.appointment_time,
          assigned_doctor: args.assigned_doctor,
          status: 'Confirmed' 
        }]);
        const response = await chat.sendMessage([{ functionResponse: { name: "bookAppointment", response: { status: error ? "error" : "success" } } }]);
        return Response.json({ content: response.response.text() });
      }

      if (call.name === "cancelAppointment") {
        const args = call.args as any;
        
        const { error } = await supabase
          .from('appointments')
          .update({ status: 'Cancelled' })
          .ilike('patient_name', args.patient_name)
          .eq('phone', args.phone)
          .in('status', ['Confirmed', 'Rescheduled']);

        const response = await chat.sendMessage([{ functionResponse: { name: "cancelAppointment", response: { status: error ? "error" : "success" } } }]);
        return Response.json({ content: response.response.text() });
      }

      if (call.name === "rescheduleAppointment") {
        const args = call.args as any;
        
        const { data: oldAppts } = await supabase
          .from('appointments')
          .select('*')
          .ilike('patient_name', args.patient_name)
          .eq('phone', args.phone)
          .in('status', ['Confirmed', 'Rescheduled'])
          .order('id', { ascending: false })
          .limit(1);

        if (!oldAppts || oldAppts.length === 0) {
          const response = await chat.sendMessage([{ functionResponse: { name: "rescheduleAppointment", response: { error: "No active appointment found." } } }]);
          return Response.json({ content: response.response.text() });
        }

        const oldAppt = oldAppts[0];

        await supabase.from('appointments').update({ status: 'Cancelled' }).eq('id', oldAppt.id);

        const { error } = await supabase.from('appointments').insert([{
          patient_name: oldAppt.patient_name,
          dob: oldAppt.dob, 
          phone: oldAppt.phone,
          appointment_date: args.new_date,
          appointment_time: args.new_time,
          assigned_doctor: args.new_doctor,
          status: 'Rescheduled'
        }]);

        const response = await chat.sendMessage([{ functionResponse: { name: "rescheduleAppointment", response: { status: error ? "error" : "success" } } }]);
        return Response.json({ content: response.response.text() });
      }
    }

    return Response.json({ content: result.response.text() });

  } catch (error: any) {
    console.error('Detailed API Error:', error.message || error);
    return Response.json(
      { content: 'I am currently experiencing technical difficulties. Please call the clinic directly.' }, 
      { status: 500 }
    );
  }
}