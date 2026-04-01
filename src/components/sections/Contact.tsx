"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-pastel-yellow/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Info */}
          <div className="w-full lg:w-1/2">
            <p className="text-school-yellow font-bold text-lg mb-4">Inquiry Form</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Get In <span className="text-school-yellow">Touch</span> With Us</h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed max-w-lg font-open-sans">
              Have questions about admissions or our curriculum? We're here to help! Reach out to us and we'll get back to you immediately.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6 p-4 bg-white/50 border border-white/20 rounded-3xl group hover:bg-white transition-all shadow-sm">
                <div className="w-14 h-14 rounded-[1.25rem] bg-school-yellow flex items-center justify-center shadow-lg shadow-yellow-200 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Phone</h4>
                  <p className="text-slate-500">+91 91234 56789</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 p-4 bg-white/50 border border-white/20 rounded-3xl group hover:bg-white transition-all shadow-sm">
                <div className="w-14 h-14 rounded-[1.25rem] bg-school-blue flex items-center justify-center shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Email</h4>
                  <p className="text-slate-500">admission@elementpreschool.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 p-4 bg-white/50 border border-white/20 rounded-3xl group hover:bg-white transition-all shadow-sm">
                <div className="w-14 h-14 rounded-[1.25rem] bg-school-green flex items-center justify-center shadow-lg shadow-green-200 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Address</h4>
                  <p className="text-slate-500">Plot 123, Karanjade, Navi Mumbai</p>
                </div>
              </div>

              <motion.a 
                href="https://wa.me/919123456789" 
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-school-green rounded-2xl text-white font-bold shadow-lg shadow-green-200 hover:bg-green-600 transition-all transition-colors"
                rel="noreferrer"
              >
                  <MessageCircle className="w-6 h-6" />
                  Chat on WhatsApp
              </motion.a>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101408.217144702!2d-122.0838510!3d37.3860517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb9fe5f285e3d%3A0x8b5109a227086f55!2sSunnyvale%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy"
                className="grayscale hover:grayscale-0 transition-all duration-700 h-full w-full opacity-100"
              />
            </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 p-8 md:p-12 bg-white rounded-[3rem] shadow-2xl shadow-yellow-200/50 border-8 border-white"
          >
            <h3 className="text-3xl font-bold text-slate-800 mb-8">Send Inquiry <span className="text-school-yellow">Message</span></h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Parent's Name</label>
                  <input type="text" className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-school-yellow focus:bg-white focus:outline-none transition-all placeholder-slate-300" placeholder="Full name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Child's Name</label>
                  <input type="text" className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-school-yellow focus:bg-white focus:outline-none transition-all placeholder-slate-300" placeholder="Child's full name" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Child's Age</label>
                  <input type="number" className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-school-yellow focus:bg-white focus:outline-none transition-all placeholder-slate-300" placeholder="Age" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Contact Number</label>
                  <input type="tel" className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-school-yellow focus:bg-white focus:outline-none transition-all placeholder-slate-300" placeholder="Phone number" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email address</label>
                <input type="email" className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-school-yellow focus:bg-white focus:outline-none transition-all placeholder-slate-300" placeholder="Example@email.com" />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                <textarea className="w-full p-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-school-yellow focus:bg-white focus:outline-none transition-all placeholder-slate-300 h-32" placeholder="Tell us about your requirements..."></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-school-yellow hover:bg-yellow-500 text-white font-bold text-lg rounded-2xl shadow-xl shadow-yellow-100 transition-all flex items-center justify-center gap-3"
              >
                Send Inquiry
                <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
