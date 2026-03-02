"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

const locations = [
    {
        name: "Nagaroor Branch",
        address: "PRMX+MGC, Junction Kallambalam Road, Nagaroor, Kerala 695102",
        landmark: "Located in MT Mart Building",
        mapUrl:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.3!2d76.75!3d8.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMzQnNDguMCJOIDc2wrA0NScwMC4wIkU!5e0!3m2!1sen!2sin!4v1",
        directionsUrl: "https://www.google.com/maps/dir//PRMX%2BMGC,+Junction+Kallambalam+Road,+Nagaroor,+Kerala+695102",
    },
    {
        name: "Kazhakkootam Branch",
        address: "Kazhakkootam, Thiruvananthapuram, Kerala",
        landmark: "Expanding presence in Kazhakkootam area",
        mapUrl:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.3!2d76.86!3d8.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMzMnMzYuMCJOIDc2wrA1MScwMC4wIkU!5e0!3m2!1sen!2sin!4v1",
        directionsUrl: "https://www.google.com/maps/dir//Kazhakkootam,+Thiruvananthapuram,+Kerala",
    },
];

export default function LocationsSection() {
    return (
        <section className="py-20 bg-secondary-gray">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Find Us
                    </span>
                    <h2 className="heading-font text-4xl md:text-5xl font-bold mt-3">
                        Two Convenient <span className="text-gold">Locations</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {locations.map((loc, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            className="bg-black/40 border border-white/10 rounded-2xl overflow-hidden"
                        >
                            {/* Map embed */}
                            <div className="h-[220px] bg-secondary-gray">
                                <iframe
                                    src={loc.mapUrl}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title={`${loc.name} Map`}
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="heading-font text-xl font-bold text-gold mb-3">
                                    {loc.name}
                                </h3>
                                <div className="space-y-2.5 text-sm text-gray-300 mb-5">
                                    <p className="flex items-start gap-2">
                                        <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                                        {loc.address}
                                    </p>
                                    <p className="flex items-center gap-2 text-gray-500">
                                        <Navigation size={14} className="text-gold" />
                                        {loc.landmark}
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <Clock size={16} className="text-gold" />
                                        Mon–Sat: 5:30 AM – 8:30 PM
                                    </p>
                                </div>
                                <div className="flex gap-3">
                                    <a
                                        href={loc.directionsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 text-center bg-gold text-black font-bold py-2.5 rounded-lg text-sm uppercase tracking-wide hover:scale-105 transition-transform"
                                    >
                                        Get Directions
                                    </a>
                                    <a
                                        href="tel:+919895675323"
                                        className="flex items-center gap-2 bg-white/10 text-white font-bold px-4 py-2.5 rounded-lg text-sm hover:bg-white/20 transition-colors"
                                    >
                                        <Phone size={14} /> Call
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
