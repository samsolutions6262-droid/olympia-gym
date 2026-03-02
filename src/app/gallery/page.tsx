"use client";

import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, Zap, Users, Camera } from "lucide-react";
import Link from "next/link";

const categories = [
    { icon: <Dumbbell className="w-6 h-6" />, label: "Strength Training Area" },
    { icon: <HeartPulse className="w-6 h-6" />, label: "Cardio Zone" },
    { icon: <Zap className="w-6 h-6" />, label: "CrossFit Section" },
    { icon: <Users className="w-6 h-6" />, label: "Training Sessions" },
    { icon: <Camera className="w-6 h-6" />, label: "Facilities" },
];

// Placeholder gallery items — will be real images
const galleryItems = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    category: categories[i % categories.length].label,
    gradient: [
        "from-gold/30 to-gold/5",
        "from-accent-red/20 to-accent-red/5",
        "from-success/20 to-success/5",
        "from-blue-500/20 to-blue-500/5",
        "from-purple-500/20 to-purple-500/5",
        "from-gold/20 to-accent-red/10",
    ][i % 6],
    icon: [
        <Dumbbell key="d" className="w-12 h-12" />,
        <HeartPulse key="h" className="w-12 h-12" />,
        <Zap key="z" className="w-12 h-12" />,
        <Users key="u" className="w-12 h-12" />,
        <Camera key="c" className="w-12 h-12" />,
    ][i % 5],
}));

export default function GalleryPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-20 pb-16 bg-gradient-to-b from-secondary-gray to-black">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Take a Look
                    </motion.span>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="heading-font text-5xl md:text-6xl font-bold mt-3">
                        Our <span className="text-gold">Gallery</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-gray-400 mt-4 max-w-xl mx-auto">
                        See what makes Olympia Gym the smart choice — modern equipment, professional training, and a supportive community.
                    </motion.p>
                </div>
            </section>

            {/* Category tabs */}
            <section className="py-4 bg-black border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-3">
                    {categories.map((c, i) => (
                        <button
                            key={i}
                            className="flex items-center gap-2 bg-secondary-gray border border-white/10 rounded-full px-4 py-2 text-sm text-gray-400 hover:text-gold hover:border-gold/30 transition-colors cursor-default"
                        >
                            {c.icon} {c.label}
                        </button>
                    ))}
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-16 bg-black">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {galleryItems.map((item, i) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.03 }}
                                className={`aspect-square bg-gradient-to-br ${item.gradient} rounded-xl flex flex-col items-center justify-center text-gold/50 hover:text-gold transition-colors border border-white/5 hover:border-gold/20`}
                            >
                                {item.icon}
                                <span className="text-xs mt-2 text-gray-500">{item.category}</span>
                            </motion.div>
                        ))}
                    </div>
                    <p className="text-center text-gray-500 text-sm mt-8">
                        📸 Real gym photos coming soon! Follow us on <a href="https://instagram.com/olympia_gym_nagaroor" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">@olympia_gym_nagaroor</a> for daily updates.
                    </p>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-secondary-gray text-center">
                <div className="max-w-xl mx-auto px-6">
                    <h2 className="heading-font text-3xl font-bold mb-3">
                        See It For <span className="text-gold">Yourself</span>
                    </h2>
                    <p className="text-gray-400 mb-6">
                        Walk-ins always welcome! Come get a free tour of our facilities at either of our locations.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block bg-gold text-black font-bold px-8 py-3.5 rounded-lg uppercase tracking-wide hover:scale-105 transition-transform"
                    >
                        Book a Free Tour
                    </Link>
                </div>
            </section>
        </>
    );
}
