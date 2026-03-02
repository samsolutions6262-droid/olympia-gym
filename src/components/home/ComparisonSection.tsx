"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const rows = [
    { feature: "Admission Fee", olympia: "₹0", other: "₹500–1500", olympiaGood: true, otherGood: false },
    { feature: "Monthly Cost", olympia: "₹600", other: "₹1500–3000", olympiaGood: true, otherGood: false },
    { feature: "Certified Trainers", olympia: "Included", other: "Extra charge", olympiaGood: true, otherGood: false },
    { feature: "Diet Plans", olympia: "Included", other: "Extra charge", olympiaGood: true, otherGood: false },
    { feature: "Equipment", olympia: "Modern", other: "Varies", olympiaGood: true, otherGood: false },
    { feature: "Locations", olympia: "2 (Nagaroor + KZK)", other: "Usually 1", olympiaGood: true, otherGood: false },
    { feature: "Daily Hours", olympia: "15 hrs/day", other: "Varies", olympiaGood: true, otherGood: false },
    { feature: "Total First Month", olympia: "₹600", other: "₹3000–7500", olympiaGood: true, otherGood: false },
];

export default function ComparisonSection() {
    return (
        <section className="py-20 bg-black">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Compare
                    </span>
                    <h2 className="heading-font text-4xl md:text-5xl font-bold mt-3">
                        Olympia Gym <span className="text-gold">vs. Others</span>
                    </h2>
                    <p className="text-gray-400 mt-3">
                        Professional training at half the cost — without compromising quality
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="bg-secondary-gray border border-white/10 rounded-2xl overflow-hidden"
                >
                    {/* Header row */}
                    <div className="grid grid-cols-3 bg-white/5 p-4 text-sm font-bold">
                        <span className="text-gray-400">Feature</span>
                        <span className="text-gold text-center">Olympia Gym</span>
                        <span className="text-gray-400 text-center">Other Gyms</span>
                    </div>

                    {/* Rows */}
                    {rows.map((r, i) => (
                        <div
                            key={i}
                            className={`grid grid-cols-3 p-4 text-sm items-center ${i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"
                                } ${i < rows.length - 1 ? "border-b border-white/5" : ""}`}
                        >
                            <span className="text-gray-300 font-medium">{r.feature}</span>
                            <span className="text-center flex items-center justify-center gap-1.5">
                                {r.olympiaGood ? (
                                    <Check size={14} className="text-success" />
                                ) : (
                                    <X size={14} className="text-accent-red" />
                                )}
                                <span className={r.olympiaGood ? "text-success font-semibold" : "text-accent-red"}>
                                    {r.olympia}
                                </span>
                            </span>
                            <span className="text-center flex items-center justify-center gap-1.5">
                                {r.otherGood ? (
                                    <Check size={14} className="text-success" />
                                ) : (
                                    <X size={14} className="text-accent-red/60" />
                                )}
                                <span className="text-gray-500">{r.other}</span>
                            </span>
                        </div>
                    ))}
                </motion.div>

                <div className="text-center mt-8">
                    <p className="text-gold font-semibold text-lg">
                        You save up to ₹6,900 in your first month alone 🎉
                    </p>
                </div>
            </div>
        </section>
    );
}
