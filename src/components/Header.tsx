"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, Clock } from "lucide-react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/membership", label: "Membership" },
    { href: "/locations", label: "Locations" },
    { href: "/schedule", label: "Schedule" },
    { href: "/gallery", label: "Gallery" },
    { href: "/review", label: "Review" },
    { href: "/contact", label: "Contact" },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <>
            {/* Top info bar */}
            <div className="bg-gold text-black text-sm font-medium hidden md:block">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-1.5">
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-1.5">
                            <Clock size={14} /> Mon–Sat: 5:30 AM – 8:30 PM
                        </span>
                        <span className="flex items-center gap-1.5">
                            <MapPin size={14} /> Nagaroor &amp; Kazhakkootam
                        </span>
                    </div>
                    <a
                        href="tel:+919895675323"
                        className="flex items-center gap-1.5 hover:underline"
                    >
                        <Phone size={14} /> 98956 75323
                    </a>
                </div>
            </div>

            {/* Main nav */}
            <header
                className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-black/95 backdrop-blur-md shadow-lg shadow-gold/5"
                    : "bg-black/80 backdrop-blur-sm"
                    }`}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
                    {/* Logo / Brand */}
                    <Link href="/" className="flex items-center gap-2">
                        <span className="heading-font text-2xl md:text-3xl font-bold tracking-wider text-gold">
                            OLYMPIA
                        </span>
                        <span className="heading-font text-2xl md:text-3xl font-bold tracking-wider text-white">
                            GYM
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-6">
                        {navLinks.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                className="text-sm font-medium text-gray-300 hover:text-gold transition-colors uppercase tracking-wide"
                            >
                                {l.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop CTA */}
                    <Link
                        href="/membership"
                        className="hidden lg:inline-flex items-center gap-2 bg-gold text-black font-bold text-sm px-5 py-2.5 rounded-lg hover:scale-105 transition-transform uppercase tracking-wide"
                    >
                        Join Now – ₹600
                    </Link>

                    {/* Mobile Hamburger */}
                    <button
                        className="lg:hidden text-white"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </header>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 top-[56px] z-40 bg-black/98 backdrop-blur-xl flex flex-col items-center pt-10 gap-5 lg:hidden"
                    >
                        {navLinks.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                onClick={() => setMobileOpen(false)}
                                className="text-xl font-medium text-gray-200 hover:text-gold transition-colors uppercase tracking-wider"
                            >
                                {l.label}
                            </Link>
                        ))}
                        <Link
                            href="/membership"
                            onClick={() => setMobileOpen(false)}
                            className="mt-4 bg-gold text-black font-bold text-lg px-8 py-3 rounded-lg uppercase tracking-wide"
                        >
                            Join Now – ₹600
                        </Link>
                        <a
                            href="tel:+919895675323"
                            className="mt-2 text-gold flex items-center gap-2 text-lg"
                        >
                            <Phone size={20} /> 98956 75323
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
