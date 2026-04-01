"use client";

import Link from "next/link";
import { 
  Rocket, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Search,
  ChevronRight 
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-20 overflow-hidden relative">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-white/[0.02] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative z-10">
          {/* Logo & Intro */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group w-max">
              <div className="w-10 h-10 bg-school-yellow rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:rotate-12">
                <Rocket className="text-slate-900 w-6 h-6" />
              </div>
              <span className="font-outfit text-2xl font-bold tracking-tight text-white">
                Element<span className="text-school-blue">International</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Karanjade's leading pre-school dedicated to fostering curiosity and safe development in every child.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-school-blue hover:text-white transition-all hover:scale-110 active:scale-95 shadow-md">
                  <Icon className="w-5 h-5 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-xl font-bold text-white font-outfit">Quick Links</h4>
            <div className="grid grid-cols-2 gap-4">
              {["Home", "About", "Activities", "Gallery", "Events", "Contact", "Privacy Policy", "Terms"].map((link) => (
                <Link key={link} href={`#${link.toLowerCase()}`} className="text-sm hover:text-school-yellow transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Opening Hours */}
          <div className="flex flex-col gap-6">
            <h4 className="text-xl font-bold text-white font-outfit">Opening Hours</h4>
            <ul className="space-y-4">
              <li className="flex justify-between text-sm border-b border-white/5 pb-2">
                <span>Mon - Fri</span>
                <span className="text-white font-bold">08:00 - 16:30</span>
              </li>
              <li className="flex justify-between text-sm border-b border-white/5 pb-2">
                <span>Saturday</span>
                <span className="text-white font-bold">09:00 - 14:00</span>
              </li>
              <li className="flex justify-between text-sm">
                <span>Sunday</span>
                <span className="text-school-yellow font-bold uppercase">Closed</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="text-xl font-bold text-white font-outfit">Newsletter</h4>
            <p className="text-sm">Get the latest news and updates from our school directly in your inbox.</p>
            <div className="relative group">
              <input type="email" placeholder="Your Email" className="w-full bg-slate-800 border-2 border-slate-700 p-4 rounded-2xl focus:border-school-blue focus:outline-none transition-all placeholder-slate-500 text-sm focus:bg-slate-700" />
              <button className="absolute right-2 top-2 bottom-2 bg-school-yellow hover:bg-yellow-500 text-slate-900 px-4 rounded-xl font-bold shadow-lg transition-all hover:scale-105 active:scale-95 text-xs flex items-center gap-2">
                Join
                <Search className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-xs">
          <p>© {currentYear} Element International Pre School. All rights reserved.</p>
          <div className="flex gap-8">
             <span>Crafted by <span className="text-white font-bold cursor-pointer hover:text-school-blue transition-colors">Webcore</span></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
