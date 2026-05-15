"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { LogOut, Calendar, Clock, User, ShieldCheck, XCircle } from "lucide-react";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function AdminPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState("Staff");

  const fetchAppointments = async (email: string) => {
    let query = supabase.from('appointments').select('*');
    
    if (email.includes('liam')) {
      setUserRole("Dr. Liam O'Connor");
      query = query.eq('assigned_doctor', "Dr. Liam O'Connor");
    } else if (email.includes('siobhan')) {
      setUserRole("Dr. Siobhan Gallagher");
      query = query.eq('assigned_doctor', "Dr. Siobhan Gallagher");
    } else {
      setUserRole("System Admin");
    }

    const { data } = await query.order('id', { ascending: false });
    if (data) setAppointments(data);
    setIsLoading(false);
  };

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session || !session.user?.email) {
        router.push("/staff/login");
        return;
      }
      setIsAuthenticated(true);
      fetchAppointments(session.user.email.toLowerCase());
    };
    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/staff/login");
  };

  // ADMIN ONLY ACTION: Manual Cancellation
  const handleAdminCancel = async (id: string) => {
    if (confirm("Are you sure you want to cancel this appointment?")) {
      await supabase.from('appointments').update({ status: 'Cancelled' }).eq('id', id);
      // Refresh the data after cancelling
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user?.email) fetchAppointments(session.user.email.toLowerCase());
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'cancelled': 
        return <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold border border-red-200">Cancelled</span>;
      case 'rescheduled': 
        return <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-bold border border-orange-200">Rescheduled</span>;
      default: 
        return <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">Confirmed</span>;
    }
  };

  if (!isAuthenticated || isLoading) return <div className="min-h-screen flex items-center justify-center text-emerald-800 font-bold">Unlocking secure ledger...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 min-h-[60vh]">
      <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-3xl font-extrabold text-emerald-800 flex items-center gap-3">
            {userRole === "System Admin" ? <ShieldCheck className="text-emerald-600" size={32} /> : <User className="text-emerald-600" size={32} />}
            {userRole} Dashboard
          </h1>
          <p className="text-stone-500 mt-1">Eire Clinic • Authorized Access Only</p>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-stone-600 hover:text-red-600 transition-colors font-bold bg-stone-100 hover:bg-red-50 px-4 py-2 rounded-lg">
          Secure Logout <LogOut size={18} />
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-100 text-stone-600 border-b border-stone-200">
              <th className="p-4 font-bold text-sm">Patient Name</th>
              {/* RESTRICTED COLUMNS: Only Admin sees DOB and Phone */}
              {userRole === "System Admin" && <th className="p-4 font-bold text-sm">DOB</th>}
              {userRole === "System Admin" && <th className="p-4 font-bold text-sm">Phone</th>}
              
              <th className="p-4 font-bold text-sm">Date</th>
              <th className="p-4 font-bold text-sm">Time</th>
              
              {userRole === "System Admin" && <th className="p-4 font-bold text-sm">Doctor</th>}
              <th className="p-4 font-bold text-sm">Status</th>
              
              {/* ADMIN ACTION COLUMN */}
              {userRole === "System Admin" && <th className="p-4 font-bold text-sm text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={userRole === "System Admin" ? 8 : 4} className="p-8 text-center text-stone-500">
                  No appointments found.
                </td>
              </tr>
            ) : (
              appointments.map((apt, idx) => (
                <tr key={apt.id || idx} className="border-b border-stone-100 hover:bg-stone-50 transition-colors">
                  <td className="p-4 font-bold text-stone-800 whitespace-nowrap">{apt.patient_name}</td>
                  
                  {/* RESTRICTED DATA */}
                  {userRole === "System Admin" && <td className="p-4 text-stone-600 whitespace-nowrap">{apt.dob}</td>}
                  {userRole === "System Admin" && <td className="p-4 text-stone-600 whitespace-nowrap">{apt.phone}</td>}
                  
                  <td className="p-4 font-medium text-stone-800 whitespace-nowrap">
                    <div className="flex items-center gap-2"><Calendar size={14} className="text-stone-400"/> {apt.appointment_date}</div>
                  </td>
                  <td className="p-4 font-bold text-emerald-700 whitespace-nowrap">
                    <div className="flex items-center gap-2"><Clock size={14} className="text-emerald-500"/> {apt.appointment_time}</div>
                  </td>
                  
                  {userRole === "System Admin" && (
                    <td className="p-4 text-stone-600 font-medium whitespace-nowrap">
                      <div className="flex items-center gap-2"><User size={14} className="text-stone-400"/> {apt.assigned_doctor}</div>
                    </td>
                  )}
                  
                  <td className="p-4">{getStatusBadge(apt.status)}</td>
                  
                  {/* ADMIN CANCEL BUTTON */}
                  {userRole === "System Admin" && (
                    <td className="p-4 text-right">
                      {apt.status !== 'Cancelled' && (
                        <button 
                          onClick={() => handleAdminCancel(apt.id)}
                          className="text-stone-400 hover:text-red-600 transition-colors"
                          title="Cancel Appointment"
                        >
                          <XCircle size={20} />
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}