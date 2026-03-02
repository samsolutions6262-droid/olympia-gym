"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Shield, Clock, Sparkles } from "lucide-react";

export default function CTAFormSection() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        // simulate submission
        await new Promise((r) => setTimeout(r, 1200));
        setLoading(false);
        setSubmitted(true);
    };

    return (
        <section className="py-20 bg-black relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute -top-20 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px]" />
            <div className="absolute -bottom-20 left-0 w-[300px] h-[300px] bg-accent-red/5 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left content */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="heading-font text-4xl md:text-5xl font-bold mb-4">
                                Start Your Fitness Journey{" "}
                                <span className="text-gold">Today</span>
                            </h2>
                            <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
                                Join hundreds of members who chose smart, affordable fitness. No
                                excuses — just ₹600/month with zero admission fee.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-sm text-gray-300">
                                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
                                        <Shield size={18} className="text-gold" />
                                    </div>
                                    <span>No hidden charges — honest pricing guaranteed</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-300">
                                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
                                        <Sparkles size={18} className="text-gold" />
                                    </div>
                                    <span>No admission fee — save ₹500–1000 instantly</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-300">
                                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center">
                                        <Clock size={18} className="text-gold" />
                                    </div>
                                    <span>Same-day joining available — start today!</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                    >
                        {submitted ? (
                            <div className="bg-secondary-gray border border-success/30 rounded-2xl p-10 text-center">
                                <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-3xl">🎉</span>
                                </div>
                                <h3 className="heading-font text-2xl font-bold text-success mb-2">
                                    Welcome to Olympia Gym!
                                </h3>
                                <p className="text-gray-400">
                                    We&apos;ll contact you within 24 hours. Get ready to transform!
                                </p>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="bg-secondary-gray border border-white/10 rounded-2xl p-8"
                            >
                                <h3 className="heading-font text-2xl font-bold mb-6 text-center">
                                    Join <span className="text-gold">Olympia Gym</span> Now
                                </h3>

                                <div className="space-y-4">
                                    <input
                                        type="text"
                                        placeholder="Your Name *"
                                        required
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone Number *"
                                        required
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email Address *"
                                        required
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors"
                                    />
                                    <select
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-400 focus:border-gold/50 focus:outline-none transition-colors"
                                    >
                                        <option value="">Preferred Location</option>
                                        <option value="nagaroor">Nagaroor</option>
                                        <option value="kazhakkootam">Kazhakkootam</option>
                                    </select>
                                    <select
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-400 focus:border-gold/50 focus:outline-none transition-colors"
                                    >
                                        <option value="">Membership Plan Interest</option>
                                        <option value="1month">1 Month — ₹600</option>
                                        <option value="2month">2 Months — ₹1,000</option>
                                        <option value="couple">Couple Offer — ₹1,000/person</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full mt-6 bg-gold text-black font-bold py-3.5 rounded-lg uppercase tracking-wide hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 disabled:opacity-60"
                                >
                                    {loading ? (
                                        <span className="animate-spin w-5 h-5 border-2 border-black/30 border-t-black rounded-full" />
                                    ) : (
                                        <>
                                            <Send size={16} /> Join Olympia Gym Now
                                        </>
                                    )}
                                </button>

                                <p className="text-center text-xs text-gray-500 mt-4">
                                    No spam. We&apos;ll only contact you about your membership.
                                </p>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
