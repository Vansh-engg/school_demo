"use client";

import { motion } from "framer-motion";
import { Sparkles, Calendar, ArrowRight } from "lucide-react";

export default function AdmissionOpen() {
  return (
    <section id="admission" className="py-20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-school-blue/5 -z-10" />
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-school-yellow via-school-blue to-school-green" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-blue-200/50 border-4 border-school-blue/10 flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden"
        >
          {/* Animated sparkles */}
          <Sparkles className="absolute top-10 right-10 w-12 h-12 text-school-yellow animate-pulse opacity-20" />
          <Sparkles className="absolute bottom-10 left-10 w-8 h-8 text-school-green animate-pulse delay-700 opacity-20" />

          <div className="max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-school-green/10 text-school-green font-bold text-sm mb-6 border border-school-green/20">
              <Calendar className="w-4 h-4" />
              <span>Enrollment is Open!</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Admissions Open for <span className="text-school-blue">2026-27</span>
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed font-open-sans">
              Secure your child's future at Element International Pre School. Experience our world-class curriculum and nurturing environment in Karanjade, Navi Mumbai.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-school-blue text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-xl shadow-blue-200 flex items-center gap-3 hover:bg-blue-600 transition-colors mx-auto lg:mx-0"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Apply Now
              <ArrowRight className="w-6 h-6" />
            </motion.button>
          </div>

          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 bg-school-yellow/20 rounded-full flex items-center justify-center relative z-10 p-8">
              <div className="text-center">
                <span className="block text-6xl md:text-7xl mb-2">🎈</span>
                <p className="font-outfit font-bold text-slate-800 text-xl">Limited Seats<br/>Available!</p>
              </div>
            </div>
            {/* Background decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 md:w-96 md:h-96 bg-school-blue/10 rounded-full -z-10 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
