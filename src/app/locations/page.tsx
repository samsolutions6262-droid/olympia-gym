"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, Users } from "lucide-react";
import Link from "next/link";

const locations = [
    {
        name: "Nagaroor Branch",
        subtitle: "Primary Location",
        address: "PRMX+MGC, Junction Kallambalam Road, Nagaroor, Kerala 695102",
        landmark: "Located in MT Mart Building",
        area: "Serving Nagaroor, Attingal & nearby areas",
        mapUrl:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.3!2d76.75!3d8.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMzQnNDguMCJOIDc2wrA0NScwMC4wIkU!5e0!3m2!1sen!2sin!4v1",
        directionsUrl:
            "https://www.google.com/maps/dir//PRMX%2BMGC,+Junction+Kallambalam+Road,+Nagaroor,+Kerala+695102",
    },
    {
        name: "Kazhakkootam Branch",
        subtitle: "Secondary Location",
        address: "Kazhakkootam, Thiruvananthapuram, Kerala",
        landmark: "Near Kazhakkootam Junction",
        area: "Serving Kazhakkootam & surroundings",
        mapUrl:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.3!2d76.86!3d8.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMzMnMzYuMCJOIDc2wrA1MScwMC4wIkU!5e0!3m2!1sen!2sin!4v1",
        directionsUrl:
            "https://www.google.com/maps/dir//Kazhakkootam,+Thiruvananthapuram,+Kerala",
    },
];

export default function LocationsPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-20 pb-16 bg-gradient-to-b from-secondary-gray to-black">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Find Us
                    </motion.span>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="heading-font text-5xl md:text-6xl font-bold mt-3">
                        Our <span className="text-gold">Locations</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-gray-400 mt-4 max-w-xl mx-auto">
                        Two convenient locations in Thiruvananthapuram. One membership works at both — train wherever is convenient for you.
                    </motion.p>
                </div>
            </section>

            {/* One Membership Banner */}
            <section className="py-6 bg-gold/10 border-y border-gold/20">
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-3 text-center">
                    <Users size={20} className="text-gold" />
                    <span className="text-gold font-semibold">One Membership, Two Locations</span>
                    <span className="text-gray-400 hidden md:inline">— Access both branches with any membership plan</span>
                </div>
            </section>

            {/* Locations Grid */}
            <section className="py-16 bg-black">
                <div className="max-w-7xl mx-auto px-6 space-y-16">
                    {locations.map((loc, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-secondary-gray border border-white/10 rounded-2xl overflow-hidden"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-2">
                                {/* Map */}
                                <div className="h-[300px] lg:h-auto">
                                    <iframe
                                        src={loc.mapUrl}
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0, minHeight: 300 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title={`${loc.name} Map`}
                                    />
                                </div>
                                {/* Info */}
                                <div className="p-8 lg:p-10 flex flex-col justify-center">
                                    <span className="text-gold text-xs font-semibold uppercase tracking-widest">{loc.subtitle}</span>
                                    <h2 className="heading-font text-3xl font-bold mt-2 mb-5">{loc.name}</h2>
                                    <div className="space-y-3 text-gray-300 text-sm mb-6">
                                        <p className="flex items-start gap-3">
                                            <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                                            {loc.address}
                                        </p>
                                        <p className="flex items-center gap-3">
                                            <Navigation size={16} className="text-gold shrink-0" />
                                            {loc.landmark}
                                        </p>
                                        <p className="flex items-center gap-3 text-gray-500">
                                            <Users size={16} className="text-gold shrink-0" />
                                            {loc.area}
                                        </p>
                                        <p className="flex items-center gap-3">
                                            <Clock size={16} className="text-gold shrink-0" />
                                            Mon–Sat: 5:30 AM – 8:30 PM
                                        </p>
                                        <p className="flex items-center gap-3">
                                            <Phone size={16} className="text-gold shrink-0" />
                                            <a href="tel:+919895675323" className="hover:text-gold transition-colors">98956 75323</a>
                                        </p>
                                    </div>
                                    <div className="flex gap-3">
                                        <a
                                            href={loc.directionsUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-gold text-black font-bold px-6 py-3 rounded-lg text-sm uppercase tracking-wide hover:scale-105 transition-transform"
                                        >
                                            Get Directions
                                        </a>
                                        <a
                                            href="tel:+919895675323"
                                            className="bg-white/10 text-white font-bold px-6 py-3 rounded-lg text-sm hover:bg-white/20 transition-colors flex items-center gap-2"
                                        >
                                            <Phone size={14} /> Call Now
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Visit CTA */}
            <section className="py-16 bg-secondary-gray text-center">
                <div className="max-w-xl mx-auto px-6">
                    <h2 className="heading-font text-3xl font-bold mb-3">
                        Drop By <span className="text-gold">Anytime</span>
                    </h2>
                    <p className="text-gray-400 mb-6">
                        Walk-ins welcome! Come get a free facility tour, meet our trainers, and see what Olympia Gym is all about. No obligation.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block bg-gold text-black font-bold px-8 py-3.5 rounded-lg uppercase tracking-wide hover:scale-105 transition-transform"
                    >
                        Contact Us
                    </Link>
                </div>
            </section>
        </>
    );
}
