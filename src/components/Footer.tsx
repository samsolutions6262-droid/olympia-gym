import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Clock } from "lucide-react";

const quickLinks = [
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/membership", label: "Membership" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
];

const services = [
    "Strength Training",
    "Cardio & Fat Loss",
    "Body Building",
    "CrossFit Training",
    "Personal Training",
    "Diet Nutrition",
];

export default function Footer() {
    return (
        <footer className="bg-secondary-gray border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                {/* Brand */}
                <div>
                    <h3 className="heading-font text-2xl font-bold tracking-wider mb-4">
                        <span className="text-gold">OLYMPIA</span> GYM
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                        Affordable Fitness, Professional Results. Join
                        Thiruvananthapuram&apos;s best value gym from just ₹600/month with
                        NO admission fee.
                    </p>
                    <div className="flex gap-3">
                        <a
                            href="https://instagram.com/olympia_gym_nagaroor"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold hover:text-black transition-colors"
                        >
                            <Instagram size={18} />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="heading-font text-lg font-bold uppercase tracking-wide mb-4 text-gold">
                        Quick Links
                    </h4>
                    <ul className="space-y-2.5">
                        {quickLinks.map((l) => (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    className="text-gray-400 text-sm hover:text-gold transition-colors"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h4 className="heading-font text-lg font-bold uppercase tracking-wide mb-4 text-gold">
                        Our Services
                    </h4>
                    <ul className="space-y-2.5">
                        {services.map((s) => (
                            <li key={s} className="text-gray-400 text-sm">
                                {s}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="heading-font text-lg font-bold uppercase tracking-wide mb-4 text-gold">
                        Contact Us
                    </h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li className="flex items-start gap-2">
                            <MapPin size={16} className="mt-0.5 text-gold shrink-0" />
                            <span>
                                PRMX+MGC, Junction Kallambalam Road, Nagaroor, Kerala 695102
                            </span>
                        </li>
                        <li>
                            <a
                                href="tel:+919895675323"
                                className="flex items-center gap-2 hover:text-gold transition-colors"
                            >
                                <Phone size={16} className="text-gold" /> 98956 75323
                            </a>
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail size={16} className="text-gold" /> contact@olympiagym.com
                        </li>
                        <li className="flex items-center gap-2">
                            <Clock size={16} className="text-gold" /> Mon–Sat: 5:30 AM – 8:30 PM
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/10 py-5">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-2">
                    <p>© {new Date().getFullYear()} Olympia Gym Nagaroor. All rights reserved.</p>
                    <p>Affordable Fitness, Professional Results 💪</p>
                </div>
            </div>
        </footer>
    );
}
