"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Mrithul",
        duration: "5-year member",
        rating: 5,
        text: "Awesome experience... nice training sessions and can work out anytime. The trainers really care about your progress!",
    },
    {
        name: "Ananthu Vijayan",
        duration: "3-year member",
        rating: 5,
        text: "My favorite gym! 🏋️‍♀️ Great atmosphere, affordable prices, and professional trainers who know what they're doing.",
    },
    {
        name: "Krishna Mohan",
        duration: "Long-time member",
        rating: 5,
        text: "If you look for better fitness then join it — you'll realize that this is the best value gym in the area.",
    },
    {
        name: "Adarsh",
        duration: "Recent member",
        rating: 5,
        text: "Amazing transformation results! 📈💪🏼💥 The certified trainers guided me every step of the way.",
    },
    {
        name: "Alan Nadh",
        duration: "2-year member",
        rating: 5,
        text: "Good gym with excellent equipment and knowledgeable trainers. Best part? No hidden charges at all!",
    },
];

export default function TestimonialsSection() {
    return (
        <section className="py-20 bg-secondary-gray overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Testimonials
                    </span>
                    <h2 className="heading-font text-4xl md:text-5xl font-bold mt-3">
                        Real Members, <span className="text-gold">Real Progress</span>
                    </h2>
                    <div className="flex items-center justify-center gap-2 mt-4">
                        <div className="flex">
                            {[1, 2, 3, 4].map((s) => (
                                <Star key={s} size={18} className="text-gold fill-gold" />
                            ))}
                            <Star size={18} className="text-gold fill-gold/50" />
                        </div>
                        <span className="text-gray-400 text-sm">
                            4.3 out of 5 • 23+ Verified Google Reviews
                        </span>
                    </div>
                </div>

                {/* Horizontal scrolling testimonials */}
                <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="min-w-[300px] md:min-w-[350px] snap-start bg-black/40 border border-white/5 rounded-xl p-6 flex flex-col"
                        >
                            <Quote size={24} className="text-gold/30 mb-3" />
                            <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-4">
                                &ldquo;{t.text}&rdquo;
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center heading-font text-gold font-bold">
                                    {t.name[0]}
                                </div>
                                <div>
                                    <p className="font-semibold text-sm">{t.name}</p>
                                    <p className="text-gray-500 text-xs">{t.duration}</p>
                                </div>
                                <div className="ml-auto flex">
                                    {Array.from({ length: t.rating }).map((_, j) => (
                                        <Star key={j} size={12} className="text-gold fill-gold" />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
