"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { MessageCircle, Rocket, X } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function FloatingEnrollButton() {
  const [show, setShow] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 100 }}
          className="fixed bottom-8 right-8 z-[60] flex flex-col items-end gap-4"
        >
          {/* Tooltip message */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white px-4 py-2 rounded-2xl shadow-xl border border-slate-100 text-sm font-bold text-slate-800 mb-2 flex items-center gap-2"
              >
                 Join our school community today! <span className="text-xl">🎓</span>
              </motion.div>
            )}
          </AnimatePresence>

          <Link href="#contact"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="w-14 h-14 md:w-16 md:h-16 bg-school-green hover:bg-green-600 rounded-full shadow-2xl flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
            <Rocket className="w-6 h-6 md:w-8 md:h-8 group-hover:animate-bounce" />
            
            {/* Notification dot */}
            <span className="absolute top-0 right-0 w-3 h-3 md:w-4 md:h-4 bg-red-500 rounded-full border-2 border-white animate-ping" />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
