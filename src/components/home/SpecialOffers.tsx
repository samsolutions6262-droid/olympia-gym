"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gift, Sparkles, ArrowRight } from "lucide-react";

export default function SpecialOffers() {
    return (
        <section className="py-20 bg-black relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/5 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-12">
                    <span className="text-accent-red text-sm font-semibold uppercase tracking-widest flex items-center justify-center gap-2">
                        <Sparkles size={16} /> Limited Time Offers
                    </span>
                    <h2 className="heading-font text-4xl md:text-5xl font-bold mt-3">
                        🎉 Act Now &amp; <span className="text-gold">Save Big</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Couple Offer Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative bg-gradient-to-br from-gold/10 to-gold/5 border-2 border-gold/30 rounded-2xl p-8 md:p-10 overflow-hidden"
                    >
                        <div className="absolute top-4 right-4 bg-accent-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                            Most Popular
                        </div>
                        <div className="flex items-center gap-3 mb-4">
                            <Gift className="text-gold w-8 h-8" />
                            <h3 className="heading-font text-2xl font-bold text-gold">
                                COUPLE SPECIAL
                            </h3>
                        </div>
                        <p className="text-2xl md:text-3xl font-bold mb-2">
                            Buy 2 Months, Get{" "}
                            <span className="text-gold">1 Month FREE</span>
                        </p>
                        <div className="flex items-baseline gap-3 mb-4">
                            <span className="heading-font text-5xl md:text-6xl font-bold text-gold">
                                ₹1,000
                            </span>
                            <span className="text-gray-400">/person</span>
                        </div>
                        <ul className="space-y-2 text-gray-300 text-sm mb-6">
                            <li className="flex items-center gap-2">
                                <span className="text-success">✓</span> 3 Months for the price of 2
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-success">✓</span> Save ₹600 per person
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-success">✓</span> Train with partner, friend, or family
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-success">✓</span> Total savings: ₹1,200 combined
                            </li>
                        </ul>
                        <Link
                            href="/membership"
                            className="inline-flex items-center gap-2 bg-gold text-black font-bold px-6 py-3 rounded-lg hover:scale-105 transition-transform uppercase text-sm tracking-wide"
                        >
                            Book Couple Membership <ArrowRight size={16} />
                        </Link>
                    </motion.div>

                    {/* No Admission Fee Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative bg-gradient-to-br from-success/5 to-success/10 border-2 border-success/20 rounded-2xl p-8 md:p-10"
                    >
                        <div className="absolute top-4 right-4 bg-success text-black text-xs font-bold px-3 py-1 rounded-full uppercase">
                            Save ₹500–1000
                        </div>
                        <h3 className="heading-font text-2xl font-bold text-success mb-4">
                            ZERO ADMISSION FEE
                        </h3>
                        <p className="text-xl md:text-2xl font-bold mb-3">
                            Most gyms charge ₹500–1500 just to join.{" "}
                            <span className="text-success">We don&apos;t.</span>
                        </p>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            When we say ₹600/month, that&apos;s exactly what you pay. No
                            surprises, no fine print, no admission charges. Just honest
                            pricing for honest people.
                        </p>
                        <div className="bg-black/30 rounded-xl p-5 mb-6">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-gray-400 text-sm">Other gyms admission fee</span>
                                <span className="text-accent-red font-bold line-through">₹500–1500</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-400 text-sm">Olympia Gym admission fee</span>
                                <span className="text-success font-bold text-xl">₹0</span>
                            </div>
                        </div>
                        <Link
                            href="/membership"
                            className="inline-flex items-center gap-2 bg-success text-black font-bold px-6 py-3 rounded-lg hover:scale-105 transition-transform uppercase text-sm tracking-wide"
                        >
                            Join With Zero Fees <ArrowRight size={16} />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
