"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight, Star } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section 
      id="home"
      className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden"
    >
      {/* Background with abstract blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-10 right-10 w-[40vw] h-[40vw] bg-pastel-yellow/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -left-20 w-[50vw] h-[50vw] bg-pastel-blue/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-pastel-green/20 rounded-full blur-3xl h-full w-full opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-school-yellow/10 text-school-yellow font-bold text-sm mb-6 border border-school-yellow/20">
              <Star className="w-4 h-4 fill-school-yellow" />
              <span>International Early Child Education</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Give Your Child the <span className="text-school-blue">Best Start</span> in Life
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-open-sans">
              Element International Pre School offers high-quality early education focusing on child development, safety, and modern learning in Karanjade, Navi Mumbai.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-school-yellow text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-yellow-200 flex items-center gap-2 hover:bg-yellow-500 transition-colors"
                onClick={() => document.getElementById("admission")?.scrollIntoView({ behavior: "smooth" })}
              >
                Enroll Now
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <button 
                onClick={() => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-3 text-slate-700 font-bold hover:text-school-blue transition-colors group px-6 py-4"
              >
                <div className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center group-hover:bg-school-blue/10 group-hover:border-school-blue transition-all">
                  <Play className="w-5 h-5 fill-slate-700 group-hover:fill-school-blue group-hover:text-school-blue" />
                </div>
                Parent Reviews
              </button>
            </div>

            {/* Micro stats under hero text */}
            <div className="mt-12 flex flex-wrap gap-8 border-t border-slate-100 pt-8">
              <div className="flex-1 min-w-[120px]">
                <p className="text-2xl md:text-3xl font-bold text-slate-800">500+</p>
                <p className="text-sm text-slate-500 font-medium">Students</p>
              </div>
              <div className="flex-1 min-w-[120px]">
                <p className="text-2xl md:text-3xl font-bold text-slate-800">40+</p>
                <p className="text-sm text-slate-500 font-medium">Qualified Teachers</p>
              </div>
              <div className="flex-1 min-w-[120px]">
                <p className="text-2xl md:text-3xl font-bold text-slate-800">15+</p>
                <p className="text-sm text-slate-500 font-medium">Years Excellence</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, type: "spring" }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group">
              <Image 
                src="/images/hero.png" 
                alt="Cheerful classroom with kids" 
                width={800} 
                height={600}
                className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent hidden group-hover:block transition-all" />
            </div>

            {/* Decorative elements */}
            <motion.div 
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-24 h-24 bg-school-green rounded-2xl flex items-center justify-center shadow-xl rotate-12 z-20"
            >
              <span className="text-4xl">🎨</span>
            </motion.div>
            
            <motion.div 
              animate={{ 
                y: [0, 20, 0],
                rotate: [0, -8, 0]
              }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 w-20 h-20 bg-school-blue rounded-full flex items-center justify-center shadow-xl -rotate-12 z-20"
            >
              <span className="text-4xl">📚</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
