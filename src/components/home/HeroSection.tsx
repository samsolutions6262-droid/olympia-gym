"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden pt-8 pb-4">
            {/* Background Image / Overlay */}
            <div
                className="absolute inset-0 bg-black z-0"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0.25
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black z-0" />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 mt-4 flex flex-col items-center text-center flex-1 justify-center">

                {/* Top Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 text-sm text-gray-200 font-medium mb-8"
                >
                    <Star size={16} className="text-gold fill-gold" /> 4.3★ from 190+ Members
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="heading-font text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[1.05] mb-6 tracking-tight uppercase"
                >
                    <span className="text-white block">Transform Your Body.</span>
                    <span className="text-gold block mt-2">Elevate Your Life.</span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 }}
                    className="text-base md:text-xl text-gray-300 mb-10 max-w-3xl leading-relaxed font-medium"
                >
                    Join Thiruvananthapuram's #1 Rated Fitness Centre. Expert trainers, modern equipment, complete programs - all under one roof across 2 premium locations.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center gap-4 mb-16"
                >
                    <Link
                        href="/membership"
                        className="w-full sm:w-auto bg-gold text-black font-bold text-sm md:text-base px-8 py-4 rounded-lg hover:scale-105 transition-transform uppercase tracking-wider shadow-lg shadow-gold/20"
                    >
                        Start Your Transformation - ₹600/Mo
                    </Link>
                    <Link
                        href="/contact"
                        className="w-full sm:w-auto border-[1.5px] border-gold text-gold font-bold text-sm md:text-base px-8 py-4 rounded-lg hover:bg-gold hover:text-black transition-all uppercase tracking-wider backdrop-blur-sm bg-black/30"
                    >
                        Book Free Trial Class
                    </Link>
                </motion.div>

            </div>

            {/* Bottom Info Boxes */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="relative z-10 w-full max-w-5xl mx-auto px-6 pb-6 mt-auto"
            >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-[#111111]/90 backdrop-blur-md border border-white/5 rounded-2xl p-5 md:p-6 flex flex-col items-center justify-center text-center hover:bg-[#1a1a1a]"
                        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                    >
                        <CheckCircle2 size={22} className="text-gold mb-3" />
                        <span className="text-gray-200 text-sm md:text-sm font-semibold">No Admission Fee</span>
                    </div>
                    <div className="bg-[#111111]/90 backdrop-blur-md border border-white/5 rounded-2xl p-5 md:p-6 flex flex-col items-center justify-center text-center hover:bg-[#1a1a1a]"
                        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                    >
                        <Star size={22} className="text-gold mb-3" />
                        <span className="text-gray-200 text-sm md:text-sm font-semibold">4.3★ Google Rating</span>
                    </div>
                    <div className="bg-[#111111]/90 backdrop-blur-md border border-white/5 rounded-2xl p-5 md:p-6 flex flex-col items-center justify-center text-center hover:bg-[#1a1a1a]"
                        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                    >
                        <MapPin size={22} className="text-gold mb-3" />
                        <span className="text-gray-200 text-sm md:text-sm font-semibold">2 Locations Access</span>
                    </div>
                    <div className="bg-[#111111]/90 backdrop-blur-md border border-white/5 rounded-2xl p-5 md:p-6 flex flex-col items-center justify-center text-center hover:bg-[#1a1a1a]"
                        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                    >
                        <Clock size={22} className="text-gold mb-3" />
                        <span className="text-gray-200 text-sm md:text-sm font-semibold">Open 5:30 AM - 8:30 PM</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
