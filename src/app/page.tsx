"use client"; 

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import Link from "next/link";
import { MapPin, Users, HeartPulse, Clock, AlertCircle, CreditCard } from "lucide-react";

/**
 * AnimatedCounter Component
 * Smoothly animates a number from a starting value to an ending value.
 * Used for the live statistics section to create an engaging UI.
 */
function AnimatedCounter({ from, to }: { from: number; to: number }) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, to, { duration: 2.5, ease: "easeOut" });
    return controls.stop;
  }, [count, to]);

  return <motion.span>{rounded}</motion.span>;
}

export default function Home() {
  return (
    // Main container wrapper
    <div className="flex flex-col items-center">
      
      {/* =========================================
          HERO SECTION
          Primary landing view with main Call to Action
      ========================================= */}
      <section className="w-full bg-emerald-700 text-white py-16 px-4 text-center flex flex-col items-center relative overflow-hidden">
        {/* Decorative background glow element */}
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-emerald-600 rounded-full opacity-50 blur-3xl"></div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-extrabold mb-4 z-10 leading-tight"
        >
          Modern Healthcare, <br /> Built for Ireland.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-base md:text-lg text-emerald-100 max-w-2xl mb-8 z-10"
        >
          Experience intelligent, hassle-free scheduling with our dedicated team of primary care physicians.
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.4 }}
           className="z-10"
        >
          <Link href="/book" className="bg-stone-50 text-emerald-800 font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-white hover:scale-105 transition-transform duration-300">
            Schedule Consultation
          </Link>
        </motion.div>
      </section>

      {/* =========================================
          QUICK INFO / LIVE STATISTICS
          Displays clinic scale and trustworthiness
      ========================================= */}
      <section className="w-full max-w-5xl mx-auto px-4 py-8 mt-[-30px] relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-stone-100 flex flex-col items-center text-center transform hover:-translate-y-1 transition duration-300">
            <div className="bg-emerald-100 p-3 rounded-full text-emerald-700 mb-3">
              <MapPin size={28} />
            </div>
            <h3 className="text-3xl font-bold text-stone-800 mb-1">
              <AnimatedCounter from={0} to={5} />
            </h3>
            <p className="text-sm text-stone-500 font-medium">Centers Across Ireland</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-stone-100 flex flex-col items-center text-center transform hover:-translate-y-1 transition duration-300">
            <div className="bg-emerald-100 p-3 rounded-full text-emerald-700 mb-3">
              <Users size={28} />
            </div>
            <h3 className="text-3xl font-bold text-stone-800 mb-1">
              <AnimatedCounter from={0} to={10} />
            </h3>
            <p className="text-sm text-stone-500 font-medium">Dedicated Professionals</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-stone-100 flex flex-col items-center text-center transform hover:-translate-y-1 transition duration-300">
            <div className="bg-emerald-100 p-3 rounded-full text-emerald-700 mb-3">
              <HeartPulse size={28} />
            </div>
            <h3 className="text-3xl font-bold text-stone-800 mb-1">
              <AnimatedCounter from={0} to={879} />
            </h3>
            <p className="text-sm text-stone-500 font-medium">Patients Treated</p>
          </div>

        </div>
      </section>

      {/* =========================================
          CLINIC POLICIES
          Important patient information cards
      ========================================= */}
      <section className="w-full max-w-5xl mx-auto px-4 py-10 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-stone-800 mb-3">Our Clinic Policies</h2>
          <div className="h-1 w-16 bg-emerald-600 mx-auto rounded"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <div className="bg-stone-100 p-5 rounded-lg flex items-start gap-3">
            <Clock className="text-emerald-700 mt-0.5 flex-shrink-0" size={20} />
            <div>
              <h4 className="text-base font-bold text-stone-800 mb-1.5">30 Minute Consults</h4>
              <p className="text-xs text-stone-600 leading-relaxed">Appointments are booked in strictly dedicated slots to guarantee your GP has time to address your concerns thoroughly.</p>
            </div>
          </div>

          <div className="bg-stone-100 p-5 rounded-lg flex items-start gap-3">
            <AlertCircle className="text-emerald-700 mt-0.5 flex-shrink-0" size={20} />
            <div>
              <h4 className="text-base font-bold text-stone-800 mb-1.5">24 Hour Cancellation</h4>
              <p className="text-xs text-stone-600 leading-relaxed">Appointments can be rescheduled via our portal up to 24 hours prior. Late cancellations restrict access for other patients.</p>
            </div>
          </div>

          <div className="bg-stone-100 p-5 rounded-lg flex items-start gap-3">
            <CreditCard className="text-emerald-700 mt-0.5 flex-shrink-0" size={20} />
            <div>
              <h4 className="text-base font-bold text-stone-800 mb-1.5">On Site Payments</h4>
              <p className="text-xs text-stone-600 leading-relaxed">Convenient on-site payment options are available before your appointment. We accept major credit and debit cards.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}