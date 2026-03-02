"use client";

import { motion } from "framer-motion";
import {
    Dumbbell,
    Flame,
    Zap,
    Apple,
    UserCheck,
    Target,
    HeartPulse,
    TrendingUp,
} from "lucide-react";

const services = [
    { icon: <Dumbbell className="w-7 h-7" />, title: "Strength Training", desc: "Build muscle and power with free weights and machines" },
    { icon: <Flame className="w-7 h-7" />, title: "Cardio Training", desc: "Burn fat and boost endurance effectively" },
    { icon: <TrendingUp className="w-7 h-7" />, title: "Body Building", desc: "Sculpt your physique with expert programs" },
    { icon: <Zap className="w-7 h-7" />, title: "CrossFit", desc: "High-intensity functional fitness training" },
    { icon: <Apple className="w-7 h-7" />, title: "Diet Nutrition", desc: "Fuel your transformation with expert plans" },
    { icon: <UserCheck className="w-7 h-7" />, title: "Personal Training", desc: "Customized one-on-one expert guidance" },
    { icon: <Target className="w-7 h-7" />, title: "Fitness Programs", desc: "Goal-specific plans for every level" },
    { icon: <HeartPulse className="w-7 h-7" />, title: "Fat Loss", desc: "Proven weight loss systems that work" },
];

export default function ServicesShowcase() {
    return (
        <section className="py-20 bg-black">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Our Services
                    </span>
                    <h2 className="heading-font text-4xl md:text-5xl font-bold mt-3">
                        Everything You Need to <span className="text-gold">Achieve Your Goals</span>
                    </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {services.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05, duration: 0.4 }}
                            className="group bg-secondary-gray border border-white/5 rounded-xl p-5 text-center hover:border-gold/30 transition-all hover:-translate-y-1 cursor-default"
                        >
                            <div className="w-14 h-14 mx-auto bg-gold/10 rounded-xl flex items-center justify-center text-gold mb-4 group-hover:bg-gold group-hover:text-black transition-colors">
                                {s.icon}
                            </div>
                            <h3 className="heading-font text-base font-bold mb-1">{s.title}</h3>
                            <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
