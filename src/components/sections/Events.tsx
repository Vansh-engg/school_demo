"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const events = [
  {
    title: "Annual Sports Day 2026",
    date: "April 15, 2026",
    time: "09:00 AM - 04:00 PM",
    location: "Main Sports Grounds",
    category: "Sports",
    bg: "bg-school-yellow/10 text-school-yellow",
    border: "border-school-yellow/20"
  },
  {
    title: "Eco-Friendly Field Trip",
    date: "May 10, 2026",
    time: "08:30 AM - 02:00 PM",
    location: "Nature Park & Zoo",
    category: "Field Trip",
    bg: "bg-school-blue/10 text-school-blue",
    border: "border-school-blue/20"
  },
  {
    title: "Grand Annual Day Gala",
    date: "June 25, 2026",
    time: "05:00 PM - 09:00 PM",
    location: "School Auditorium",
    category: "Grand Event",
    bg: "bg-school-green/10 text-school-green",
    border: "border-school-green/20"
  }
];

export default function Events() {
  return (
    <section id="events" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-school-green font-bold text-lg mb-4">Stay Updated</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 underline decoration-wavy decoration-green-300">Upcoming <span className="text-school-green">Events</span></h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-open-sans">
            Don't miss out on our upcoming school events and activities. Mark your calendars and join our community!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {events.map((event, idx) => (
            <motion.div
              layout
              key={idx}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
              className="flex flex-col p-8 rounded-[3rem] border border-slate-100 bg-white hover:bg-slate-50 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/60 transition-all hover:-translate-y-2 group"
            >
              <div className={cn("px-4 py-1 rounded-full font-bold text-sm w-fit mb-6 border", event.bg, event.border)}>
                {event.category}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6 group-hover:text-school-green transition-colors leading-tight">{event.title}</h3>
              
              <div className="space-y-4 mb-8 flex-grow">
                <div className="flex items-center gap-3 text-slate-600">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  <span className="font-semibold text-sm">{event.date}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <Clock className="w-5 h-5 text-slate-400" />
                  <span className="text-sm">{event.time}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <MapPin className="w-5 h-5 text-slate-400" />
                  <span className="text-sm">{event.location}</span>
                </div>
              </div>

              <motion.button 
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 font-bold text-slate-800 hover:text-school-green transition-colors mt-auto group"
              >
                Learn More
                <ArrowRight className="w-5 h-5 text-school-green transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
