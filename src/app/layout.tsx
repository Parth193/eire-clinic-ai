import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Activity } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eire Clinic | Professional Healthcare",
  description: "Modern GP Services in Dublin, Ireland",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-stone-50 text-stone-900 flex flex-col min-h-screen`}>
        
        {/* =========================================
            GLOBAL NAVIGATION BAR
            Clean, text based links for professional UI
        ========================================= */}
        <nav className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2 text-emerald-700 font-bold text-xl tracking-tight">
              <Activity size={28} />
              Eire Clinic
            </Link>
            <div className="hidden md:flex items-center gap-6 font-medium text-stone-600">
              <Link href="/" className="hover:text-emerald-700 transition">Home</Link>
              <Link href="/book" className="hover:text-emerald-700 transition">Patient Portal</Link>
              <Link href="/contact" className="hover:text-emerald-700 transition">Contact</Link>
              <Link href="/admin" className="hover:text-emerald-700 transition text-sm text-stone-400">Staff Login</Link>
            </div>
          </div>
        </nav>

        {/* MAIN PAGE CONTENT */}
        <main className="flex-grow">
          {children}
        </main>

        {/* =========================================
            GLOBAL FOOTER
        ========================================= */}
        <footer className="bg-stone-900 text-stone-300 py-6 text-center text-sm">
          <div className="max-w-6xl mx-auto px-4">
            <p className="mb-1 text-emerald-400 font-semibold text-lg">Eire Clinic Ireland</p>
            <p>Operating Hours: Mon to Sat | 9:00 AM to 5:30 PM</p>
            <p className="text-red-400 mb-3 text-xs">Please note: The clinic is closed daily from 1:00 PM to 1:30 PM</p>
            <p className="text-stone-500 text-xs">© 2026 Eire Clinic. All rights reserved.</p>
          </div>
        </footer>

      </body>
    </html>
  );
}