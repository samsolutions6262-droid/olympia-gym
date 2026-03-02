"use client";

import { motion } from "framer-motion";
import {
    Award,
    Heart,
    Target,
    Users,
    Dumbbell,
    Shield,
    Clock,
    MapPin,
} from "lucide-react";
import Link from "next/link";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5 },
    }),
};

const philosophy = [
    {
        icon: <Heart className="w-6 h-6" />,
        title: "Fitness For Everyone",
        desc: "Quality training shouldn't cost a fortune. We've proven that professional fitness can be affordable.",
    },
    {
        icon: <Target className="w-6 h-6" />,
        title: "Results Driven",
        desc: "No gimmicks, just hard work and expert guidance. Every program is designed to deliver measurable results.",
    },
    {
        icon: <Shield className="w-6 h-6" />,
        title: "Honest Pricing",
        desc: "No hidden fees, no admission charges, no expensive contracts. What you see is exactly what you pay.",
    },
    {
        icon: <Users className="w-6 h-6" />,
        title: "Community First",
        desc: "Building a stronger, healthier community one member at a time. Friendly, unpretentious environment for real people.",
    },
];

const trainers = [
    {
        name: "Head Trainer",
        specialization: "Strength & Body Building",
        experience: "8+ Years Experience",
        certs: "Certified Fitness Professional",
    },
    {
        name: "Senior Trainer",
        specialization: "CrossFit & Functional Training",
        experience: "5+ Years Experience",
        certs: "CrossFit Level 2 Trainer",
    },
    {
        name: "Nutrition Coach",
        specialization: "Diet Planning & Fat Loss",
        experience: "6+ Years Experience",
        certs: "Certified Nutritionist",
    },
];

const whyDifferent = [
    { icon: <span className="text-lg">₹0</span>, label: "Admission Fee — most gyms charge ₹500–1500" },
    { icon: <span className="text-lg">💰</span>, label: "Honest Pricing — what you see is what you pay" },
    { icon: <Award size={18} />, label: "Certified Trainers — professional guidance included" },
    { icon: <MapPin size={18} />, label: "Two Locations — train near home or work" },
    { icon: <Clock size={18} />, label: "15 Hours Daily — 6 days a week" },
    { icon: <Dumbbell size={18} />, label: "Real Results — focus on what works" },
];

export default function AboutPage() {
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
                        About Us
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="heading-font text-5xl md:text-6xl font-bold mt-3"
                    >
                        Our <span className="text-gold">Story</span>
                    </motion.h1>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-16 bg-black">
                <div className="max-w-4xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gray-300 leading-relaxed space-y-5 text-lg"
                    >
                        <p>
                            <strong className="text-gold">Olympia Gym</strong> was founded on
                            a simple belief: everyone deserves access to professional fitness
                            training, regardless of their budget. While other gyms charge
                            ₹2000–3000 per month plus admission fees, we&apos;ve proven that
                            quality training can be affordable.
                        </p>
                        <p>
                            Our certified professional trainers have years of experience
                            helping members achieve their goals — from weight loss to muscle
                            building, from beginners to advanced athletes. With modern
                            equipment, comprehensive programs (strength, cardio, CrossFit,
                            body building), and included nutrition counseling, we provide
                            everything you need to succeed.
                        </p>
                        <p>
                            With locations in <strong>Nagaroor</strong> and{" "}
                            <strong>Kazhakkootam</strong>, we&apos;re conveniently located for
                            hundreds of members across Thiruvananthapuram. Our 15-hour daily
                            schedule (5:30 AM – 8:30 PM) means you can train before work,
                            during lunch, or after office — whatever fits your life.
                        </p>
                        <p>
                            We don&apos;t waste money on fancy lobbies or aggressive marketing.
                            We invest in what matters: quality equipment, certified trainers,
                            and fair pricing. That&apos;s why our members stay with us year
                            after year, and why we&apos;re proud to be Thiruvananthapuram&apos;s
                            smartest fitness choice.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Philosophy */}
            <section className="py-16 bg-secondary-gray">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="heading-font text-4xl font-bold">
                            Our <span className="text-gold">Philosophy</span>
                        </h2>
                        <p className="text-gold text-lg mt-3 italic">
                            &ldquo;Fitness Should Be For Everyone, Not Just The Wealthy&rdquo;
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {philosophy.map((p, i) => (
                            <motion.div
                                key={i}
                                custom={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                className="bg-black/40 border border-white/5 rounded-xl p-6 hover:border-gold/20 transition-all"
                            >
                                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold mb-4">
                                    {p.icon}
                                </div>
                                <h3 className="heading-font text-lg font-bold mb-2">
                                    {p.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {p.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trainers */}
            <section className="py-16 bg-black">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="heading-font text-4xl font-bold">
                            Experienced &amp;{" "}
                            <span className="text-gold">Certified Professional Trainers</span>
                        </h2>
                        <p className="text-gray-400 mt-3 max-w-xl mx-auto">
                            All trainers are certified professionals with years of proven
                            results. Guidance included in your membership — no extra charges.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {trainers.map((t, i) => (
                            <motion.div
                                key={i}
                                custom={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                className="bg-secondary-gray border border-white/10 rounded-xl overflow-hidden"
                            >
                                <div className="h-48 bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center">
                                    <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center">
                                        <Dumbbell className="w-10 h-10 text-gold" />
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="heading-font text-xl font-bold mb-1">
                                        {t.name}
                                    </h3>
                                    <p className="text-gold text-sm font-medium mb-2">
                                        {t.specialization}
                                    </p>
                                    <p className="text-gray-400 text-sm">{t.experience}</p>
                                    <p className="text-gray-500 text-xs mt-1 flex items-center gap-1">
                                        <Award size={12} className="text-gold" /> {t.certs}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Different */}
            <section className="py-16 bg-secondary-gray">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="heading-font text-4xl font-bold text-center mb-10">
                        Why We&apos;re <span className="text-gold">Different</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {whyDifferent.map((w, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="flex items-center gap-4 bg-black/40 border border-white/5 rounded-lg px-5 py-4"
                            >
                                <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center text-gold shrink-0">
                                    {w.icon}
                                </div>
                                <span className="text-gray-300 text-sm">{w.label}</span>
                            </motion.div>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <Link
                            href="/membership"
                            className="bg-gold text-black font-bold px-8 py-3.5 rounded-lg uppercase tracking-wide hover:scale-105 transition-transform inline-block"
                        >
                            Join Olympia Gym Today
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
