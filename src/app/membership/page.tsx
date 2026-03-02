"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Star, ArrowRight, Shield, CreditCard } from "lucide-react";

const plans = [
    {
        name: "1-Month Membership",
        price: "600",
        perDay: "20",
        monthly: "600",
        duration: "1 Month",
        tag: "Perfect to Try",
        badge: null,
        features: [
            "Full facility access",
            "Certified trainer guidance",
            "Diet consultation included",
            "Progress tracking",
            "No admission fee",
            "Both locations access",
            "Locker & restroom facilities",
            "Flexible timing (5:30 AM – 8:30 PM)",
        ],
        cta: "Start Your Journey",
        highlight: false,
    },
    {
        name: "2-Month Membership",
        price: "1,000",
        perDay: "16.60",
        monthly: "500",
        duration: "2 Months",
        tag: "Best Value",
        badge: "⭐ Recommended",
        savings: "200",
        features: [
            "Everything in 1-month plan",
            "Better value — ₹500/month",
            "Save ₹200 vs. two 1-month plans",
            "Certified trainer guidance",
            "Diet consultation included",
            "No admission fee",
            "Both locations access",
            "Ideal for goal-focused beginners",
        ],
        cta: "Most Popular Choice",
        highlight: true,
    },
    {
        name: "Couple Membership",
        price: "1,000",
        perPerson: true,
        perDay: "11.11",
        monthly: "333",
        duration: "3 Months",
        tag: "Special Deal",
        badge: "💑 Limited Availability",
        savings: "600",
        features: [
            "Buy 2 months, get 1 month FREE",
            "₹1,000 per person for 3 months",
            "Train with partner, friend, or family",
            "Total savings: ₹1,200 combined",
            "Certified trainer guidance",
            "Diet consultation included",
            "No admission fee",
            "Mutual motivation & accountability",
        ],
        cta: "Book Couple Membership",
        highlight: false,
    },
];

const included = [
    "Zero admission fee (save ₹500–1000)",
    "Access to Nagaroor & Kazhakkootam locations",
    "Certified professional trainer guidance",
    "Personalized workout planning",
    "Diet and nutrition counseling",
    "All equipment access (strength, cardio, CrossFit)",
    "Progress tracking and fitness assessments",
    "Locker facilities",
    "Clean restrooms",
    "15-hour daily access (5:30 AM – 8:30 PM)",
    "Flexible workout schedule",
    "Supportive community environment",
];

const steps = [
    { num: "1", title: "Choose Plan", desc: "Pick the membership that fits your goals and budget" },
    { num: "2", title: "Fill Form", desc: "Simple enrollment — online or at the gym" },
    { num: "3", title: "Make Payment", desc: "Pay securely — no admission fee!" },
    { num: "4", title: "Get Orientation", desc: "Meet your trainer, get your plan" },
    { num: "5", title: "Start Training", desc: "Begin your transformation same day!" },
];

export default function MembershipPage() {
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
                        Membership Plans
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="heading-font text-5xl md:text-6xl font-bold mt-3"
                    >
                        Simple, <span className="text-gold">Honest Pricing</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 mt-4 max-w-xl mx-auto"
                    >
                        No hidden fees. No contracts. No admission charges. Professional
                        fitness at prices everyone can afford.
                    </motion.p>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="py-16 bg-black">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {plans.map((plan, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className={`relative rounded-2xl p-7 flex flex-col ${plan.highlight
                                        ? "bg-gradient-to-b from-gold/15 to-black border-2 border-gold/40 shadow-xl shadow-gold/10"
                                        : "bg-secondary-gray border border-white/10"
                                    }`}
                            >
                                {plan.badge && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-black text-xs font-bold px-4 py-1 rounded-full">
                                        {plan.badge}
                                    </div>
                                )}

                                <span className="text-xs font-bold uppercase tracking-wider text-gold mb-3 mt-1">
                                    {plan.tag}
                                </span>

                                <h3 className="heading-font text-2xl font-bold mb-3">
                                    {plan.name}
                                </h3>

                                <div className="flex items-baseline gap-1 mb-1">
                                    <span className="heading-font text-5xl font-bold text-gold">
                                        ₹{plan.price}
                                    </span>
                                    {plan.perPerson && (
                                        <span className="text-gray-400 text-sm">/person</span>
                                    )}
                                </div>
                                <p className="text-gray-500 text-sm mb-1">
                                    Effective: ₹{plan.monthly}/month • ₹{plan.perDay}/day
                                </p>
                                {plan.savings && (
                                    <p className="text-success text-sm font-medium mb-4">
                                        Save ₹{plan.savings}!
                                    </p>
                                )}
                                {!plan.savings && <div className="mb-4" />}

                                <ul className="space-y-2.5 flex-1 mb-6">
                                    {plan.features.map((f, j) => (
                                        <li key={j} className="flex items-start gap-2 text-sm text-gray-300">
                                            <Check size={14} className="text-success mt-0.5 shrink-0" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/contact"
                                    className={`block text-center font-bold py-3.5 rounded-lg uppercase text-sm tracking-wide transition-transform hover:scale-105 ${plan.highlight
                                            ? "bg-gold text-black shadow-lg shadow-gold/20"
                                            : "bg-white/10 text-white hover:bg-gold hover:text-black"
                                        }`}
                                >
                                    {plan.cta}
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What's Included */}
            <section className="py-16 bg-secondary-gray">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="heading-font text-3xl font-bold text-center mb-10">
                        What&apos;s <span className="text-gold">Included</span> in ALL
                        Memberships
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {included.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.04 }}
                                className="flex items-center gap-3 bg-black/40 border border-white/5 rounded-lg px-4 py-3"
                            >
                                <Check size={16} className="text-success shrink-0" />
                                <span className="text-gray-300 text-sm">{item}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Joining Process */}
            <section className="py-16 bg-black">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="heading-font text-3xl font-bold text-center mb-10">
                        How to <span className="text-gold">Join</span>
                    </h2>
                    <div className="flex flex-col md:flex-row gap-4 md:gap-2 items-start justify-center">
                        {steps.map((s, i) => (
                            <div key={i} className="flex flex-col items-center text-center flex-1">
                                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center heading-font text-xl font-bold text-black mb-3">
                                    {s.num}
                                </div>
                                <h4 className="font-bold text-sm mb-1">{s.title}</h4>
                                <p className="text-gray-500 text-xs">{s.desc}</p>
                                {i < steps.length - 1 && (
                                    <ArrowRight
                                        size={16}
                                        className="text-gold/40 mt-3 hidden md:block rotate-0"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Payment Options */}
            <section className="py-16 bg-secondary-gray">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <h2 className="heading-font text-3xl font-bold mb-8">
                        Payment <span className="text-gold">Options</span>
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: "Cash", icon: "💵" },
                            { label: "UPI / GPay", icon: "📱" },
                            { label: "Debit/Credit", icon: "💳" },
                            { label: "Bank Transfer", icon: "🏦" },
                        ].map((p, i) => (
                            <div
                                key={i}
                                className="bg-black/40 border border-white/10 rounded-xl p-4 flex flex-col items-center gap-2"
                            >
                                <span className="text-2xl">{p.icon}</span>
                                <span className="text-sm text-gray-300">{p.label}</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-6 text-gray-500 text-sm">
                        <Shield size={14} className="text-gold" />
                        100% Secure Payments • <CreditCard size={14} className="text-gold" /> No Contracts
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-16 bg-black text-center">
                <div className="max-w-xl mx-auto px-6">
                    <h2 className="heading-font text-3xl font-bold mb-3">
                        Ready to <span className="text-gold">Get Started?</span>
                    </h2>
                    <p className="text-gray-400 mb-6">
                        Join today, start training tomorrow. No admission fee. No hidden
                        charges.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 bg-gold text-black font-bold px-8 py-3.5 rounded-lg uppercase tracking-wide hover:scale-105 transition-transform"
                    >
                        Join Olympia Gym Now <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </>
    );
}
