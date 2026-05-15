"use client";

import { motion } from "framer-motion";
import { AlertTriangle, MapPin, Phone, ExternalLink, Clock } from "lucide-react";

/**
 * Clinic Data Array
 * Contains safe, public landmark map links for the portfolio demo.
 */
const clinics = [
  {
    city: "Dublin (Headquarters)",
    address: "124 St. Stephen's Green, Dublin 2",
    phone: "(01) 555 0199",
    mapUrl: "https://maps.google.com/?q=St.+Stephen%27s+Green,+Dublin",
    isHQ: true,
  },
  {
    city: "Cork",
    address: "Unit 4, Fitzgerald Park Center, Cork",
    phone: "(021) 555 0188",
    mapUrl: "https://maps.google.com/?q=Fitzgerald+Park,+Cork",
    isHQ: false,
  },
  {
    city: "Galway",
    address: "Eyre Square Health Hub, Galway City",
    phone: "(091) 555 0177",
    mapUrl: "https://maps.google.com/?q=Eyre+Square,+Galway",
    isHQ: false,
  },
  {
    city: "Limerick",
    address: "Shannon Airport Hub, Limerick",
    phone: "(061) 555 0166",
    mapUrl: "https://maps.google.com/?q=Shannon+Airport,+Ireland",
    isHQ: false,
  },
  {
    city: "Athlone",
    address: "Athlone Castle Care, Northgate Street",
    phone: "(090) 555 0155",
    mapUrl: "https://maps.google.com/?q=Athlone+Castle,+Athlone",
    isHQ: false,
  }
];

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      {/* =========================================
          PAGE HEADER
      ========================================= */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-extrabold text-stone-800 mb-2">Contact & Locations</h1>
        <p className="text-base text-stone-600">Find your nearest Eire Clinic or reach out to our support team.</p>
      </div>

      {/* =========================================
          EMERGENCY BANNER
      ========================================= */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-red-50 border-l-4 border-red-600 p-4 rounded-r-lg shadow-sm mb-8 flex items-start gap-3"
      >
        <AlertTriangle className="text-red-600 mt-0.5 flex-shrink-0" size={24} />
        <div>
          <h2 className="text-lg font-bold text-red-900 mb-1">Medical Emergency</h2>
          <p className="text-red-800 text-sm">
            If you are experiencing a severe medical emergency, do not use this website. <strong>Immediately dial 112 or 999</strong>.
          </p>
        </div>
      </motion.div>

      {/* =========================================
          LOCATIONS LIST
      ========================================= */}
      <div className="space-y-4">
        {clinics.map((clinic, index) => (
          <motion.div
            key={clinic.city}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.01, 
              boxShadow: "0px 10px 20px rgba(16, 185, 129, 0.1)",
              borderColor: "rgba(16, 185, 129, 0.3)"
            }}
            className="bg-white rounded-lg p-5 border border-stone-200 shadow-sm transition-colors duration-300 relative overflow-hidden"
          >
            {clinic.isHQ && (
              <div className="absolute top-0 right-0 bg-emerald-700 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-bl-lg">
                Main Hub
              </div>
            )}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              <div>
                <h4 className="text-lg font-bold text-stone-800 mb-1 flex items-center gap-2">
                  <MapPin className="text-emerald-600" size={20} />
                  {clinic.city}
                </h4>
                <p className="text-sm text-stone-600 mb-1 pl-7">{clinic.address}</p>
                <div className="pl-7 flex items-center gap-2 text-xs text-stone-500">
                  <Clock size={14}/> Mon to Sat: 9:00 to 17:30
                </div>
              </div>

              <div className="flex flex-col gap-2 md:min-w-[180px]">
                <a href={`tel:${clinic.phone.replace(/[^0-9]/g, '')}`} className="flex items-center justify-center gap-2 w-full bg-stone-100 hover:bg-stone-200 text-stone-800 text-sm font-medium py-2 px-3 rounded-md transition">
                  <Phone size={16} />
                  {clinic.phone}
                </a>
                <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-sm font-medium py-2 px-3 rounded-md transition">
                  <ExternalLink size={16} />
                  View Map
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}