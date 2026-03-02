"use client";

import { motion } from "framer-motion";
import { Clock, Sun, Sunset, Moon, Users, Coffee } from "lucide-react";
import Link from "next/link";

const hours = [
    { day: "Monday", time: "5:30 AM – 8:30 PM", open: true },
    { day: "Tuesday", time: "5:30 AM – 8:30 PM", open: true },
    { day: "Wednesday", time: "5:30 AM – 8:30 PM", open: true },
    { day: "Thursday", time: "5:30 AM – 8:30 PM", open: true },
    { day: "Friday", time: "5:30 AM – 8:30 PM", open: true },
    { day: "Saturday", time: "5:30 AM – 8:30 PM", open: true },
    { day: "Sunday", time: "Closed", open: false },
];

const bestTimes = [
    {
        icon: <Sun className="w-6 h-6" />,
        time: "5:30 – 7:00 AM",
        label: "Early Morning",
        desc: "Quietest time, best for focused workouts",
        crowd: "Low",
    },
    {
        icon: <Coffee className="w-6 h-6" />,
        time: "9:00 – 11:00 AM",
        label: "Mid-Morning",
        desc: "Moderate crowd, great energy",
        crowd: "Medium",
    },
    {
        icon: <Clock className="w-6 h-6" />,
        time: "12:00 – 2:00 PM",
        label: "Lunch Time",
        desc: "Good for office goers on break",
        crowd: "Low",
    },
    {
        icon: <Sunset className="w-6 h-6" />,
        time: "5:00 – 7:00 PM",
        label: "Evening",
        desc: "Peak hours, energetic atmosphere",
        crowd: "High",
    },
    {
        icon: <Moon className="w-6 h-6" />,
        time: "7:00 – 8:30 PM",
        label: "Late Evening",
        desc: "Moderate crowd, winding down",
        crowd: "Medium",
    },
];

export default function SchedulePage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-20 pb-16 bg-gradient-to-b from-secondary-gray to-black">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Timings
                    </motion.span>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="heading-font text-5xl md:text-6xl font-bold mt-3">
                        Schedule &amp; <span className="text-gold">Timing</span>
                    </motion.h1>
                </div>
            </section>

            {/* Hours Table */}
            <section className="py-16 bg-black">
                <div className="max-w-2xl mx-auto px-6">
                    <h2 className="heading-font text-3xl font-bold text-center mb-8">
                        Operating <span className="text-gold">Hours</span>
                    </h2>
                    <div className="bg-secondary-gray border border-white/10 rounded-2xl overflow-hidden">
                        {hours.map((h, i) => (
                            <div
                                key={i}
                                className={`flex items-center justify-between px-6 py-4 ${i < hours.length - 1 ? "border-b border-white/5" : ""
                                    } ${!h.open ? "opacity-50" : ""}`}
                            >
                                <span className="font-medium">{h.day}</span>
                                <span className={`text-sm ${h.open ? "text-gold font-semibold" : "text-gray-500"}`}>
                                    {h.time}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-4 text-gray-500 text-sm flex items-center justify-center gap-2">
                        <Clock size={14} className="text-gold" />
                        15 Hours Daily — Both Nagaroor &amp; Kazhakkootam Locations
                    </div>
                </div>
            </section>

            {/* Best Times */}
            <section className="py-16 bg-secondary-gray">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="heading-font text-3xl font-bold text-center mb-10">
                        Best Times to <span className="text-gold">Visit</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {bestTimes.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="bg-black/40 border border-white/5 rounded-xl p-5 hover:border-gold/20 transition-all"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center text-gold">
                                        {t.icon}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm">{t.label}</p>
                                        <p className="text-gold text-xs">{t.time}</p>
                                    </div>
                                </div>
                                <p className="text-gray-400 text-sm mb-2">{t.desc}</p>
                                <span
                                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${t.crowd === "Low"
                                            ? "bg-success/20 text-success"
                                            : t.crowd === "Medium"
                                                ? "bg-gold/20 text-gold"
                                                : "bg-accent-red/20 text-accent-red"
                                        }`}
                                >
                                    {t.crowd} Crowd
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-black text-center">
                <div className="max-w-xl mx-auto px-6">
                    <Users size={28} className="text-gold mx-auto mb-4" />
                    <h2 className="heading-font text-3xl font-bold mb-3">
                        Choose Your <span className="text-gold">Ideal Time</span>
                    </h2>
                    <p className="text-gray-400 mb-6">
                        With 15 hours of operation daily, there&apos;s always a perfect slot for your workout. Join from just ₹600/month!
                    </p>
                    <Link
                        href="/membership"
                        className="inline-block bg-gold text-black font-bold px-8 py-3.5 rounded-lg uppercase tracking-wide hover:scale-105 transition-transform"
                    >
                        Join Now
                    </Link>
                </div>
            </section>
        </>
    );
}
