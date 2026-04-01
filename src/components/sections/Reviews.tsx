"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useState, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Pooja Patil",
    role: "Parent of Karan",
    rating: 5,
    text: "Element Pre School is the best in Karanjade. My son developed so much confidence and social skills in just a few months!",
    avatar: "https://i.pravatar.cc/150?u=pooja"
  },
  {
    name: "Rahul Mehra",
    role: "Parent of Anaya",
    rating: 5,
    text: "The focus on safety and cleanliness is outstanding. As a parent, I feel very secure leaving my daughter here every morning.",
    avatar: "https://i.pravatar.cc/150?u=rahul"
  },
  {
    name: "Sneha Deshmukh",
    role: "Parent of Viraj",
    rating: 5,
    text: "The teaching staff are very professional and caring. The modern learning approach really helps kids understand concepts through fun.",
    avatar: "https://i.pravatar.cc/150?u=sneha"
  },
  {
    name: "Amit Shinde",
    role: "Parent of Riya",
    rating: 4,
    text: "Excellent infrastructure and very friendly atmosphere. Highly recommend this school for any parent in Navi Mumbai.",
    avatar: "https://i.pravatar.cc/150?u=amit"
  }
];

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="reviews" className="py-24 bg-pastel-blue/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Header */}
          <div className="w-full lg:w-1/3 text-center lg:text-left">
            <p className="text-school-blue font-bold text-lg mb-4">Happy Parents</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Hear What <span className="text-school-blue">Parents</span> Say About Us</h2>
            <div className="flex gap-4 justify-center lg:justify-start">
              <button onClick={prev} className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center hover:bg-school-blue hover:text-white hover:border-school-blue transition-all">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={next} className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center hover:bg-school-blue hover:text-white hover:border-school-blue transition-all">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Carousel */}
          <div className="w-full lg:w-2/3 relative h-[450px] md:h-[400px]">
            <div className="absolute inset-0 flex items-center justify-center">
              {testimonials.map((testi, i) => (
                <motion.div
                  key={i}
                  animate={{
                    opacity: index === i ? 1 : 0,
                    scale: index === i ? 1 : 0.8,
                    x: (i - index) * 50,
                    zIndex: index === i ? 10 : 0
                  }}
                  transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                  className={cn(
                    "absolute top-0 w-full max-w-[500px]",
                    index === i ? "pointer-events-auto" : "pointer-events-none"
                  )}
                >
                  <div className="bg-white p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl shadow-blue-200/50 border-4 md:border-8 border-white relative overflow-hidden group mx-4 md:mx-0">
                    <Quote className="absolute top-4 right-4 md:top-6 md:right-6 w-12 h-12 md:w-16 md:h-16 text-slate-100 group-hover:text-blue-50 transition-colors" />
                    
                    <div className="flex gap-1 mb-4 md:mb-6">
                      {[...Array(5)].map((_, star) => (
                        <Star key={star} className={cn("w-4 h-4 md:w-5 md:h-5", star < testi.rating ? "fill-school-yellow text-school-yellow" : "text-slate-200")} />
                      ))}
                    </div>
                    
                    <p className="text-base md:text-lg italic text-slate-700 mb-6 md:mb-8 font-open-sans leading-relaxed">"{testi.text}"</p>
                    
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl overflow-hidden ring-2 md:ring-4 ring-blue-50">
                        <img src={testi.avatar} alt={testi.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm md:text-base">{testi.name}</h4>
                        <p className="text-slate-500 text-xs md:text-sm">{testi.role}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
