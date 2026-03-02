"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const plans = [
    {
        name: "1 Month",
        price: "600",
        perDay: "20",
        tag: "Perfect to Start",
        features: [
            "Full facility access",
            "Certified trainer guidance",
            "Diet consultation",
            "No admission fee",
            "Both locations access",
        ],
        highlight: false,
        cta: "Start Your Journey",
    },
    {
        name: "2 Months",
        price: "1,000",
        monthly: "500",
        perDay: "16.60",
        savings: "200",
        tag: "Best Value",
        features: [
            "Everything in 1-month",
            "Better value — ₹500/month",
            "Save ₹200 total",
            "No admission fee",
            "Both locations access",
        ],
        highlight: true,
        cta: "Most Popular",
    },
    {
        name: "Couple Offer",
        price: "1,000",
        perPerson: true,
        perDay: "11.11",
        savings: "600",
        tag: "Special Deal",
        features: [
            "Buy 2 months, get 1 FREE",
            "₹1,000 per person",
            "3 months coverage each",
            "Total savings: ₹1,200",
            "Train with partner or friend",
        ],
        highlight: false,
        cta: "Limited Slots",
    },
];

export default function PricingSection() {
    return (
        <section id="pricing" className="py-20 bg-secondary-gray">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Membership Plans
                    </span>
                    <h2 className="heading-font text-4xl md:text-5xl font-bold mt-3">
                        Simple, <span className="text-gold">Honest Pricing</span>
                    </h2>
                    <p className="text-gray-400 mt-3 max-w-xl mx-auto">
                        No hidden fees. No contracts. No admission charges. What you see is
                        what you pay.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15, duration: 0.5 }}
                            className={`relative rounded-2xl p-7 flex flex-col ${plan.highlight
                                    ? "bg-gradient-to-b from-gold/15 to-black border-2 border-gold/40 shadow-xl shadow-gold/10"
                                    : "bg-black/40 border border-white/10"
                                }`}
                        >
                            {/* Tag badge */}
                            <div
                                className={`inline-flex items-center gap-1 self-start text-xs font-bold px-3 py-1 rounded-full mb-5 ${plan.highlight
                                        ? "bg-gold text-black"
                                        : "bg-white/10 text-gold"
                                    }`}
                            >
                                {plan.highlight && <Star size={12} />}
                                {plan.tag}
                            </div>

                            <h3 className="heading-font text-2xl font-bold mb-2">
                                {plan.name}
                            </h3>

                            {/* Price */}
                            <div className="flex items-baseline gap-1 mb-1">
                                <span className="heading-font text-5xl font-bold text-gold">
                                    ₹{plan.price}
                                </span>
                                {plan.perPerson && (
                                    <span className="text-gray-400 text-sm">/person</span>
                                )}
                            </div>

                            {/* Per day */}
                            <p className="text-gray-400 text-sm mb-6">
                                Just ₹{plan.perDay} per day
                                {plan.savings && (
                                    <span className="text-success ml-2">• Save ₹{plan.savings}</span>
                                )}
                            </p>

                            {/* Features */}
                            <ul className="space-y-3 flex-1 mb-6">
                                {plan.features.map((f, j) => (
                                    <li key={j} className="flex items-start gap-2 text-sm text-gray-300">
                                        <Check size={16} className="text-success mt-0.5 shrink-0" />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            {/* CTA */}
                            <Link
                                href="/membership"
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

                {/* Below pricing */}
                <div className="mt-10 text-center text-sm text-gray-400 space-y-2">
                    <p>
                        💳 Payment Methods: Cash • UPI / Google Pay • Debit/Credit Cards
                    </p>
                    <p>🔒 No Contract Lock-in • Cancel Anytime</p>
                </div>
            </div>
        </section>
    );
}
