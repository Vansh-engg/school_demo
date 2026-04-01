"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { X, Search } from "lucide-react";

const images = [
  { src: "/images/gallery1.png", alt: "Art Class" },
  { src: "/images/gallery2.png", alt: "Sports Day" },
  { src: "/images/gallery3.png", alt: "Science Lab" },
  { src: "/images/hero.png", alt: "Modern Classroom" },
  { src: "/images/about.png", alt: "Reading Circle" },
];

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-school-blue font-bold text-lg mb-4">Our Moments</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">School <span className="text-school-blue">Life Gallery</span></h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-open-sans">
            Capturing the smiles, learning, and fun moments from our day-to-day life at school.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer overflow-hidden rounded-[2rem] border-4 border-white shadow-lg"
              onClick={() => setSelected(img.src)}
            >
              <Image 
                src={img.src} 
                alt={img.alt} 
                width={800} 
                height={600}
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-full">
                  <Search className="w-8 h-8 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-8 right-8 text-white hover:rotate-90 transition-transform">
              <X className="w-10 h-10" />
            </button>
            <motion.div
              layoutId={selected}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-5xl max-h-[80vh] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white"
            >
              <img src={selected} alt="Selected" className="w-full h-full object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
