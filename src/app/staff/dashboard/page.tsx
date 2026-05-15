"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { LogOut, CalendarDays, Users } from "lucide-react";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function StaffDashboard() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const checkUser = async () => {
      // Check if there is an active session
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        // If no session exists, boot them back to the login page immediately
        router.push("/staff/login");
      } else {
        setUserEmail(session.user.email || null);
        setIsLoading(false);
      }
    };

    checkUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/staff/login");
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading secure dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <nav className="bg-emerald-800 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <CalendarDays size={24} />
          Eire Clinic Ledger
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-emerald-200 text-sm hidden md:inline">
            Logged in as: <strong>{userEmail}</strong>
          </span>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 px-3 py-1.5 rounded transition-colors text-sm font-bold"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6 mt-6">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-200 text-center">
          <Users className="mx-auto text-emerald-600 mb-4" size={48} />
          <h2 className="text-2xl font-bold text-stone-800 mb-2">Welcome to the Ledger</h2>
          <p className="text-stone-600">
            This is where we will display the appointments that Gemini saves to the database!
          </p>
        </div>
      </main>
    </div>
  );
}