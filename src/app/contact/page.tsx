"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Instagram,
    Send,
    MessageCircle,
    ChevronDown,
} from "lucide-react";

const faqs = [
    {
        q: "Is there really no admission fee?",
        a: "Absolutely! We believe in honest pricing. You pay only for your membership — no hidden charges, no admission fees.",
    },
    {
        q: "Can complete beginners join?",
        a: "Yes! Our certified trainers work with all fitness levels. We'll create a program perfect for you, even if you've never stepped foot in a gym.",
    },
    {
        q: "What should I bring to my first session?",
        a: "Comfortable workout clothes, athletic shoes, water bottle, and a towel. We provide everything else!",
    },
    {
        q: "Can I switch between Nagaroor and Kazhakkootam locations?",
        a: "Yes! Your membership works at both locations. Train wherever is convenient for you.",
    },
    {
        q: "Is the couple offer really buy 2 get 1 free?",
        a: "Yes! Each person pays ₹1,000 for 2 months and gets the 3rd month completely free. That's 3 months of professional training for ₹1,000 each.",
    },
    {
        q: "What payment methods do you accept?",
        a: "Cash, UPI/Google Pay, debit/credit cards, and bank transfer.",
    },
    {
        q: "Can I join for just 1 month to try it out?",
        a: "Absolutely! Our 1-month membership at ₹600 is perfect for trying us out. No commitments, no contracts.",
    },
    {
        q: "Do you provide diet plans?",
        a: "Yes! Nutrition counseling is included in all memberships at no extra cost.",
    },
];

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((r) => setTimeout(r, 1200));
        setLoading(false);
        setSubmitted(true);
    };

    return (
        <>
            {/* Hero */}
            <section className="pt-20 pb-16 bg-gradient-to-b from-secondary-gray to-black">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Get In Touch
                    </motion.span>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="heading-font text-5xl md:text-6xl font-bold mt-3">
                        Contact <span className="text-gold">Us</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-gray-400 mt-4 max-w-xl mx-auto">
                        Have questions? Want to learn more? We&apos;d love to hear from you. Reach out and we&apos;ll respond within 24 hours.
                    </motion.p>
                </div>
            </section>

            {/* Contact Info + Form */}
            <section className="py-16 bg-black">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left: Contact Info */}
                        <div>
                            <h2 className="heading-font text-2xl font-bold mb-6">
                                Reach <span className="text-gold">Out</span>
                            </h2>
                            <div className="space-y-5 mb-8">
                                <a href="tel:+919895675323" className="flex items-center gap-4 bg-secondary-gray border border-white/10 rounded-xl p-4 hover:border-gold/30 transition-colors">
                                    <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">Call Us</p>
                                        <p className="text-gold">98956 75323</p>
                                    </div>
                                </a>
                                <a href="https://wa.me/919895675323" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-secondary-gray border border-white/10 rounded-xl p-4 hover:border-[#25D366]/30 transition-colors">
                                    <div className="w-12 h-12 bg-[#25D366]/10 rounded-xl flex items-center justify-center text-[#25D366]">
                                        <MessageCircle size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">WhatsApp</p>
                                        <p className="text-[#25D366]">Quick Chat</p>
                                    </div>
                                </a>
                                <div className="flex items-center gap-4 bg-secondary-gray border border-white/10 rounded-xl p-4">
                                    <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">Email</p>
                                        <p className="text-gray-400">contact@olympiagym.com</p>
                                    </div>
                                </div>
                                <a href="https://instagram.com/olympia_gym_nagaroor" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-secondary-gray border border-white/10 rounded-xl p-4 hover:border-pink-500/30 transition-colors">
                                    <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center text-pink-500">
                                        <Instagram size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">Instagram</p>
                                        <p className="text-pink-400">@olympia_gym_nagaroor</p>
                                    </div>
                                </a>
                            </div>

                            {/* Location Cards */}
                            <div className="space-y-3">
                                <div className="bg-secondary-gray border border-white/10 rounded-xl p-4">
                                    <div className="flex items-start gap-3">
                                        <MapPin size={16} className="text-gold mt-0.5" />
                                        <div>
                                            <p className="font-semibold text-sm text-gold">Nagaroor</p>
                                            <p className="text-gray-400 text-xs">PRMX+MGC, Junction Kallambalam Road, Nagaroor, Kerala 695102</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-secondary-gray border border-white/10 rounded-xl p-4">
                                    <div className="flex items-start gap-3">
                                        <MapPin size={16} className="text-gold mt-0.5" />
                                        <div>
                                            <p className="font-semibold text-sm text-gold">Kazhakkootam</p>
                                            <p className="text-gray-400 text-xs">Kazhakkootam, Thiruvananthapuram, Kerala</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-gray-500 text-xs mt-2 pl-1">
                                    <Clock size={12} className="text-gold" /> Mon–Sat: 5:30 AM – 8:30 PM • Sunday: Closed
                                </div>
                            </div>
                        </div>

                        {/* Right: Form */}
                        <div>
                            {submitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-secondary-gray border border-success/30 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center"
                                >
                                    <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <span className="text-3xl">🎉</span>
                                    </div>
                                    <h3 className="heading-font text-2xl font-bold text-success mb-2">Message Sent!</h3>
                                    <p className="text-gray-400">We&apos;ll get back to you within 24 hours. Thanks for your interest in Olympia Gym!</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="bg-secondary-gray border border-white/10 rounded-2xl p-8">
                                    <h3 className="heading-font text-2xl font-bold mb-6">
                                        Send a <span className="text-gold">Message</span>
                                    </h3>
                                    <div className="space-y-4">
                                        <input type="text" placeholder="Your Name *" required className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors" />
                                        <input type="tel" placeholder="Phone Number *" required className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors" />
                                        <input type="email" placeholder="Email Address *" required className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors" />
                                        <select className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-400 focus:border-gold/50 focus:outline-none transition-colors">
                                            <option value="">Preferred Location</option>
                                            <option value="nagaroor">Nagaroor</option>
                                            <option value="kazhakkootam">Kazhakkootam</option>
                                        </select>
                                        <select className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-400 focus:border-gold/50 focus:outline-none transition-colors">
                                            <option value="">Membership Interest</option>
                                            <option value="1month">1 Month — ₹600</option>
                                            <option value="2month">2 Months — ₹1,000</option>
                                            <option value="couple">Couple Offer — ₹1,000/person</option>
                                        </select>
                                        <textarea placeholder="Message / Questions (Optional)" rows={3} className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors resize-none" />
                                        <select className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-400 focus:border-gold/50 focus:outline-none transition-colors">
                                            <option value="">How did you hear about us?</option>
                                            <option value="google">Google Search</option>
                                            <option value="instagram">Instagram</option>
                                            <option value="friend">Friend / Referral</option>
                                            <option value="walkin">Walked Past</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <button type="submit" disabled={loading} className="w-full mt-6 bg-gold text-black font-bold py-3.5 rounded-lg uppercase tracking-wide hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 disabled:opacity-60">
                                        {loading ? (
                                            <span className="animate-spin w-5 h-5 border-2 border-black/30 border-t-black rounded-full" />
                                        ) : (
                                            <>
                                                <Send size={16} /> Get Started Today
                                            </>
                                        )}
                                    </button>
                                    <p className="text-center text-xs text-gray-500 mt-3">
                                        We&apos;ll respond within 24 hours. No spam, guaranteed.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="py-16 bg-secondary-gray">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="heading-font text-3xl font-bold text-center mb-10">
                        Frequently Asked <span className="text-gold">Questions</span>
                    </h2>
                    <div className="space-y-3">
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="bg-black/40 border border-white/5 rounded-xl overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors"
                                >
                                    <span className="font-medium text-sm pr-4">{faq.q}</span>
                                    <ChevronDown
                                        size={18}
                                        className={`text-gold shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>
                                {openFaq === i && (
                                    <div className="px-6 pb-4 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-3">
                                        {faq.a}
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
