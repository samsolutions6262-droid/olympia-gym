"use client";

import { motion } from "framer-motion";
import { Wallet, Award, Dumbbell, Clock, MapPin, Users } from "lucide-react";

const values = [
    {
        icon: <Wallet className="w-8 h-8" />,
        title: "Unbeatable Prices",
        desc: "Professional training starting at just ₹600/month — that's only ₹20 per day! NO hidden fees, NO admission charges.",
    },
    {
        icon: <Award className="w-8 h-8" />,
        title: "Certified Professional Trainers",
        desc: "Experienced, certified trainers who actually guide you. Expert coaching included in your membership.",
    },
    {
        icon: <Dumbbell className="w-8 h-8" />,
        title: "Complete Facility",
        desc: "Strength training, cardio, CrossFit, body building — all under one roof with modern, well-maintained equipment.",
    },
    {
        icon: <Clock className="w-8 h-8" />,
        title: "Flexible Timing",
        desc: "5:30 AM to 8:30 PM, Monday to Saturday. Train before work, during lunch, or after — fits your schedule.",
    },
    {
        icon: <MapPin className="w-8 h-8" />,
        title: "Two Convenient Locations",
        desc: "Nagaroor and Kazhakkootam — close to home or work. Access both locations with one membership.",
    },
    {
        icon: <Users className="w-8 h-8" />,
        title: "Everyone Welcome",
        desc: "Gents & Ladies co-ed facility. All fitness levels from beginners to athletes. Friendly, non-intimidating environment.",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5 },
    }),
};

export default function ValueProposition() {
    return (
        <section className="py-20 bg-secondary-gray">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Why Choose Us
                    </span>
                    <h2 className="heading-font text-4xl md:text-5xl font-bold mt-3">
                        Thiruvananthapuram&apos;s <span className="text-gold">Smartest Fitness Choice</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {values.map((v, i) => (
                        <motion.div
                            key={i}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={fadeUp}
                            className="group bg-black/40 border border-white/5 rounded-xl p-7 hover:border-gold/30 transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center text-gold mb-5 group-hover:bg-gold group-hover:text-black transition-colors">
                                {v.icon}
                            </div>
                            <h3 className="heading-font text-xl font-bold mb-2">{v.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
