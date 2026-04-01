"use client";

import { motion } from "framer-motion";
import { 
  Users, 
  ShieldCheck, 
  Laptop, 
  Smile, 
  LayoutDashboard, 
  Award,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const activities = [
  {
    icon: <Users className="w-8 h-8 text-white" />,
    title: "Experienced Teachers",
    desc: "Our educators are specialists in early childhood development.",
    bg: "bg-school-yellow",
    shadow: "shadow-school-yellow/30"
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-white" />,
    title: "Safe Environment",
    desc: "CCTV monitored, child-proofed, and medically-ready spaces.",
    bg: "bg-school-blue",
    shadow: "shadow-school-blue/30"
  },
  {
    icon: <Laptop className="w-8 h-8 text-white" />,
    title: "Modern Learning",
    desc: "Using the latest educational tools and creative curricula.",
    bg: "bg-school-green",
    shadow: "shadow-school-green/30"
  },
  {
    icon: <Smile className="w-8 h-8 text-white" />,
    title: "Fun Activities",
    desc: "Every day is an adventure with music, games, and art.",
    bg: "bg-school-yellow",
    shadow: "shadow-school-yellow/30"
  },
  {
    icon: <LayoutDashboard className="w-8 h-8 text-white" />,
    title: "Holistic Development",
    desc: "Focusing on physical, social, and emotional growth.",
    bg: "bg-school-blue",
    shadow: "shadow-school-blue/30"
  },
  {
    icon: <Award className="w-8 h-8 text-white" />,
    title: "Quality Standards",
    desc: "Committed to excellence in every aspect of preschool life.",
    bg: "bg-school-green",
    shadow: "shadow-school-green/30"
  }
];

export default function WhyChooseUs() {
  return (
    <section id="activities" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-school-blue font-bold text-lg mb-4">The Best Choice</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose <span className="text-school-yellow underline decoration-wavy decoration-yellow-300">Us?</span></h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-open-sans">
            We offer more than just a classroom; we provide at atmosphere where children feel home while they learn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((act, idx) => (
            <motion.div
              layout
              key={idx}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
              className="group p-8 rounded-[2rem] border border-slate-100 bg-white hover:bg-slate-50 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/60 transition-all hover:-translate-y-2"
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg",
                act.bg,
                act.shadow
              )}>
                {act.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-school-blue transition-colors">{act.title}</h3>
              <p className="text-slate-500 leading-relaxed font-open-sans">{act.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
