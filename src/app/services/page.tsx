"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    Dumbbell,
    Flame,
    Zap,
    Apple,
    UserCheck,
    Target,
    HeartPulse,
    TrendingUp,
    ArrowRight,
    Check,
} from "lucide-react";

const services = [
    {
        icon: <Dumbbell className="w-10 h-10" />,
        title: "Strength Training",
        tagline: "Build Muscle & Power",
        desc: "Build muscle, increase strength, and transform your physique with our comprehensive strength training program. Whether you're looking to add size, improve functional strength, or just get toned, our certified trainers will design a program perfect for you.",
        features: [
            "Free weights and resistance machines",
            "Progressive overload training",
            "Form correction and safety focus",
            "Beginner to advanced progression",
            "Equipment included in ₹600/month membership",
        ],
    },
    {
        icon: <Flame className="w-10 h-10" />,
        title: "Cardio & Fat Loss",
        tagline: "Burn Fat & Boost Endurance",
        desc: "Our cardio and fat loss programs are designed to help you shed weight effectively while improving cardiovascular health. Featuring treadmills, bikes, ellipticals, and high-intensity interval training.",
        features: [
            "Modern cardio equipment",
            "High-intensity fat burning workouts",
            "Endurance training programs",
            "Body composition improvement",
            "Personalized weight loss protocols",
        ],
    },
    {
        icon: <TrendingUp className="w-10 h-10" />,
        title: "Body Building",
        tagline: "Sculpt Your Physique",
        desc: "Our body building programs cover everything from beginner muscle building to advanced hypertrophy training. Get expert guidance on bulking, cutting, and achieving the physique you've always wanted.",
        features: [
            "Muscle hypertrophy programs",
            "Advanced lifting techniques",
            "Bulking and cutting cycles",
            "Supplement guidance",
            "Progress tracking & assessments",
        ],
    },
    {
        icon: <Zap className="w-10 h-10" />,
        title: "CrossFit Training",
        tagline: "High-Intensity Functional Fitness",
        desc: "Experience the thrill of CrossFit — high-intensity functional fitness that builds strength, endurance, and agility. Our WODs (Workout of the Day) keep things exciting and challenging.",
        features: [
            "Daily WODs (Workout of the Day)",
            "Olympic lifting basics",
            "Metabolic conditioning",
            "Scaled options for beginners",
            "Community training atmosphere",
        ],
    },
    {
        icon: <Apple className="w-10 h-10" />,
        title: "Diet Nutrition",
        tagline: "Fuel Your Transformation",
        desc: "Proper nutrition is the foundation of any fitness goal. Our nutrition counseling is included in every membership — get personalized meal plans, macro calculations, and budget-friendly diet strategies.",
        features: [
            "Personalized nutrition plans",
            "Macro tracking guidance",
            "Vegetarian & non-veg options",
            "Budget-friendly meal ideas",
            "Supplement recommendations",
        ],
    },
    {
        icon: <UserCheck className="w-10 h-10" />,
        title: "Personal Training",
        tagline: "One-on-One Expert Guidance",
        desc: "Get dedicated attention from our certified professional trainers. Personal training includes customized workout plans, form correction, and motivation to help you stay on track.",
        features: [
            "Customized workout plans",
            "One-on-one coaching sessions",
            "Goal-specific programming",
            "Form correction & safety",
            "Motivation & accountability",
        ],
    },
    {
        icon: <Target className="w-10 h-10" />,
        title: "Fitness Programs",
        tagline: "Goal-Specific Plans",
        desc: "Whether you're a beginner starting your journey, a senior looking for age-appropriate exercise, or someone maintaining their fitness level — we have a program designed specifically for you.",
        features: [
            "Beginner-friendly programs",
            "Senior fitness (age-appropriate)",
            "Youth fitness (teen programs)",
            "Rehabilitation support",
            "Maintenance programs",
        ],
    },
    {
        icon: <HeartPulse className="w-10 h-10" />,
        title: "General Fitness",
        tagline: "Overall Health Improvement",
        desc: "General fitness training focuses on building overall health, stamina, flexibility, and functional fitness. Perfect for those who want to feel better, move better, and live healthier.",
        features: [
            "Functional fitness training",
            "Stamina and endurance building",
            "Flexibility and mobility work",
            "Holistic health improvement",
            "Assessment and progress tracking",
        ],
    },
];

export default function ServicesPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-20 pb-16 bg-gradient-to-b from-secondary-gray to-black">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-gold text-sm font-semibold uppercase tracking-widest"
                    >
                        What We Offer
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="heading-font text-5xl md:text-6xl font-bold mt-3"
                    >
                        Our <span className="text-gold">Services</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 mt-4 max-w-xl mx-auto"
                    >
                        Everything you need to achieve your fitness goals — all included in
                        your membership starting at just ₹600/month.
                    </motion.p>
                </div>
            </section>

            {/* Services */}
            <section className="py-16 bg-black">
                <div className="max-w-5xl mx-auto px-6 space-y-12">
                    {services.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="bg-secondary-gray border border-white/5 rounded-2xl p-8 md:p-10 hover:border-gold/20 transition-all"
                        >
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="w-16 h-16 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0">
                                    {s.icon}
                                </div>
                                <div className="flex-1">
                                    <h2 className="heading-font text-2xl font-bold mb-1">
                                        {s.title}
                                    </h2>
                                    <p className="text-gold text-sm font-medium mb-3">
                                        {s.tagline}
                                    </p>
                                    <p className="text-gray-400 leading-relaxed mb-5">{s.desc}</p>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                        {s.features.map((f, j) => (
                                            <li
                                                key={j}
                                                className="flex items-center gap-2 text-sm text-gray-300"
                                            >
                                                <Check size={14} className="text-success shrink-0" /> {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-secondary-gray text-center">
                <div className="max-w-xl mx-auto px-6">
                    <h2 className="heading-font text-3xl font-bold mb-4">
                        All Services <span className="text-gold">Included</span> in Your
                        Membership
                    </h2>
                    <p className="text-gray-400 mb-6">
                        Starting at just ₹600/month with no admission fee. Get access to
                        everything — certified trainers, diet plans, and all facilities.
                    </p>
                    <Link
                        href="/membership"
                        className="inline-flex items-center gap-2 bg-gold text-black font-bold px-8 py-3.5 rounded-lg uppercase tracking-wide hover:scale-105 transition-transform"
                    >
                        View Membership Plans <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </>
    );
}
