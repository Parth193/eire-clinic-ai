"use client";

import { useState, useEffect, useRef } from "react";
import { Info, Send, Calendar, ShieldAlert, User, Bot } from "lucide-react";

export default function BookAppointment() {
  // We manage the chat history ourselves now, completely bypassing third-party wrappers
  const [messages, setMessages] = useState([
    { id: "welcome", role: 'assistant', content: "Hello! I am the Eire Clinic scheduling assistant. I can help you book, reschedule, or cancel a 30 minute consultation at our Dublin center.\n\nHow can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Automatically scroll down when new messages arrive
  const messagesEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle sending the message to our API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { id: Date.now().toString(), role: 'user', content: input };
    
    // 1. Instantly show the user's message on the screen
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // 2. Send the conversation to our custom brain
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });
      
      const data = await response.json();
      
      // 3. Show Gemini's response on the screen
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: data.content }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: "I'm having a little trouble connecting to the clinic network. Please try again in a moment!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      
      <div className="mb-6 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-stone-800 mb-2">Patient Portal</h1>
        <p className="text-base text-stone-600">Schedule your consultation using our intelligent booking assistant.</p>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-6 rounded-r-lg flex items-start gap-3 max-w-4xl mx-auto">
        <Info className="text-amber-600 mt-0.5 flex-shrink-0" size={20} />
        <div>
          <h3 className="font-bold text-amber-900 text-sm">Dublin Headquarters Only</h3>
          <p className="text-xs text-amber-800 mt-1 leading-relaxed">
            Our AI assistant currently schedules exclusively for Dublin. For Cork, Galway, Athlone, or Limerick, please visit our Contact Page.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-stretch max-w-5xl mx-auto">
        
        {/* LEFT COLUMN: LIVE AI CHAT HUB */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden flex flex-col h-[550px]">
          
          <div className="bg-emerald-700 p-3 text-white flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-full">
              <Calendar size={18} />
            </div>
            <div>
              <h2 className="font-bold text-sm">Eire AI Assistant</h2>
              <p className="text-[10px] text-emerald-200 uppercase tracking-wider flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Online
              </p>
            </div>
          </div>

          {/* DYNAMIC CHAT MESSAGES AREA */}
          <div className="flex-grow bg-stone-50 p-4 overflow-y-auto flex flex-col gap-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex items-end gap-2 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === 'user' ? 'bg-stone-800 text-white' : 'bg-emerald-100 text-emerald-800'}`}>
                    {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>

                  <div className={`p-3 rounded-2xl text-sm whitespace-pre-wrap shadow-sm ${
                    m.role === 'user' 
                      ? 'bg-stone-800 text-white rounded-tr-none' 
                      : 'bg-white border border-stone-200 text-stone-800 rounded-tl-none'
                  }`}>
                    {m.content}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                 <div className="bg-white border border-stone-200 p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                    <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* CHAT INPUT FORM */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-stone-100">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                placeholder="Type your message here..." 
                className="flex-grow bg-stone-100 text-sm text-stone-800 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
              />
              <button 
                type="submit" 
                disabled={isLoading || !input.trim()}
                className="bg-emerald-700 text-white p-2.5 rounded-lg hover:bg-emerald-800 transition flex items-center justify-center disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: GUIDELINES PANEL */}
        <div className="bg-stone-50 rounded-xl p-5 border border-stone-200 flex flex-col h-[550px] overflow-y-auto">
          <h3 className="font-bold text-lg text-stone-800 mb-4 flex items-center gap-2">
            <ShieldAlert className="text-emerald-700" size={20}/>
            Booking Rules
          </h3>
          
          <ul className="space-y-4">
            <li className="flex gap-3">
              <div className="bg-emerald-100 text-emerald-800 font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs">1</div>
              <div>
                <h4 className="font-bold text-stone-800 text-sm">Have Details Ready</h4>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">Provide your Full Name, Date of Birth and a ten digit phone number when asked.</p>
              </div>
            </li>
            <li className="flex gap-3">
              <div className="bg-emerald-100 text-emerald-800 font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs">2</div>
              <div>
                <h4 className="font-bold text-stone-800 text-sm">Select a Time</h4>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">Appointments are strictly thirty minute blocks between 9:00 AM and 5:30 PM (Closed 1:00 PM to 1:30 PM).</p>
              </div>
            </li>
            <li className="flex gap-3">
              <div className="bg-emerald-100 text-emerald-800 font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs">3</div>
              <div>
                <h4 className="font-bold text-stone-800 text-sm">Doctor Assignment</h4>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">Your dedicated physician will be assigned automatically based on availability.</p>
              </div>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}