"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Smile } from "lucide-react";
import Image from "next/image";

const highlights = [
  {
    icon: <Smile className="w-6 h-6 text-school-yellow" />,
    title: "Fun Learning",
    desc: "We use interactive methods to make learning enjoyable for kids."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-school-green" />,
    title: "Safe Environment",
    desc: "Your child's safety is our top priority, with 24/7 security."
  },
  {
    icon: <CheckCircle2 className="w-6 h-6 text-school-blue" />,
    title: "Qualified Teachers",
    desc: "Experienced educators who care for every child's growth."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl skew-y-2 hover:skew-y-0 transition-transform duration-500">
              <Image 
                src="/images/about.png" 
                alt="Teacher with kids" 
                width={800} 
                height={600}
                className="w-full h-auto"
              />
            </div>
            {/* Background shape */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-school-green/20 rounded-[3rem] -z-10 animate-blob" />
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <p className="text-school-blue font-bold text-lg mb-4">Quality Early Education</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Nurturing Growth & <span className="text-school-green">Discovery</span>
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              At Element International Pre School, we provide a holistic early learning experience. Our mission is to foster curiosity, build confidence, and ensure every child develops in a safe, loving, and intellectually stimulating environment.
            </p>
            <div className="space-y-6">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-3xl bg-white shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-inner mt-1">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-800 mb-1">{item.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
