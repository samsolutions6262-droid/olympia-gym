"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Send, ArrowLeft, ExternalLink, Shield } from "lucide-react";

// Olympia Gym Google Maps review link
const GOOGLE_REVIEW_URL =
    "https://www.google.com/maps/place/Olympia+Gym/@8.7341959,76.8487621,17z/data=!4m16!1m9!3m8!1s0x3b05c25e29de67f5:0x534221e625f2b2d2!2sOlympia+Gym!8m2!3d8.7341959!4d76.8487621!9m1!1b1!16s%2Fg%2F11css7d41_!3m5!1s0x3b05c25e29de67f5:0x534221e625f2b2d2!8m2!3d8.7341959!4d76.8487621!16s%2Fg%2F11css7d41_?hl=en-US&entry=ttu";

type Phase = "rate" | "google-redirect" | "private-feedback" | "feedback-sent";

export default function ReviewPage() {
    const [phase, setPhase] = useState<Phase>("rate");
    const [hoveredStar, setHoveredStar] = useState(0);
    const [selectedRating, setSelectedRating] = useState(0);
    const [feedbackSent, setFeedbackSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleStarClick = (rating: number) => {
        setSelectedRating(rating);

        if (rating >= 4) {
            // 4 or 5 stars → redirect to Google Maps review
            setPhase("google-redirect");
        } else {
            // 1, 2, or 3 stars → private feedback form
            setPhase("private-feedback");
        }
    };

    const handleFeedbackSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        // In production, send this to your backend API
        await new Promise((r) => setTimeout(r, 1500));
        setLoading(false);
        setFeedbackSent(true);
        setPhase("feedback-sent");
    };

    const handleReset = () => {
        setPhase("rate");
        setSelectedRating(0);
        setHoveredStar(0);
        setFeedbackSent(false);
    };

    const starLabels = ["", "Poor", "Fair", "Good", "Great", "Excellent"];

    return (
        <>
            {/* Hero */}
            <section className="pt-20 pb-10 bg-gradient-to-b from-secondary-gray to-black">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-gold text-sm font-semibold uppercase tracking-widest"
                    >
                        We Value Your Opinion
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="heading-font text-5xl md:text-6xl font-bold mt-3"
                    >
                        Rate Your <span className="text-gold">Experience</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 mt-4 max-w-lg mx-auto"
                    >
                        Your feedback helps us improve and serve you better. How was your
                        experience at Olympia Gym?
                    </motion.p>
                </div>
            </section>

            {/* Main Review Area */}
            <section className="py-16 bg-black">
                <div className="max-w-xl mx-auto px-6">
                    <AnimatePresence mode="wait">
                        {/* PHASE 1: Star Rating Selection */}
                        {phase === "rate" && (
                            <motion.div
                                key="rate"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="bg-secondary-gray border border-white/10 rounded-2xl p-8 md:p-10 text-center"
                            >
                                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Star size={28} className="text-gold" />
                                </div>
                                <h2 className="heading-font text-2xl font-bold mb-2">
                                    How would you rate us?
                                </h2>
                                <p className="text-gray-400 text-sm mb-8">
                                    Tap a star to rate your experience at Olympia Gym
                                </p>

                                {/* Star Selection */}
                                <div className="flex justify-center gap-3 mb-4">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            onMouseEnter={() => setHoveredStar(star)}
                                            onMouseLeave={() => setHoveredStar(0)}
                                            onClick={() => handleStarClick(star)}
                                            className="transition-transform hover:scale-125 active:scale-95"
                                            aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                                        >
                                            <Star
                                                size={44}
                                                className={`transition-colors ${star <= (hoveredStar || selectedRating)
                                                    ? "text-gold fill-gold"
                                                    : "text-gray-600"
                                                    }`}
                                            />
                                        </button>
                                    ))}
                                </div>

                                {/* Hover label */}
                                <p className="text-gold font-medium text-sm h-5">
                                    {hoveredStar > 0
                                        ? starLabels[hoveredStar]
                                        : selectedRating > 0
                                            ? starLabels[selectedRating]
                                            : ""}
                                </p>
                            </motion.div>
                        )}

                        {/* PHASE 2: Google Redirect (4-5 stars) */}
                        {phase === "google-redirect" && (
                            <motion.div
                                key="google"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="bg-secondary-gray border border-success/20 rounded-2xl p-8 md:p-10 text-center"
                            >
                                <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <span className="text-3xl">🎉</span>
                                </div>

                                {/* Show selected stars */}
                                <div className="flex justify-center gap-1 mb-4">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={28}
                                            className={
                                                star <= selectedRating
                                                    ? "text-gold fill-gold"
                                                    : "text-gray-700"
                                            }
                                        />
                                    ))}
                                </div>

                                <h2 className="heading-font text-2xl font-bold mb-2 text-success">
                                    Thank You! We&apos;re So Glad!
                                </h2>
                                <p className="text-gray-300 mb-2">
                                    We&apos;re thrilled to hear you had a{" "}
                                    <span className="text-gold font-semibold">
                                        {selectedRating === 5 ? "excellent" : "great"}
                                    </span>{" "}
                                    experience!
                                </p>
                                <p className="text-gray-400 text-sm mb-8">
                                    Would you mind sharing your experience on Google? It helps
                                    others discover Olympia Gym and means the world to us! 🙏
                                </p>

                                <a
                                    href={GOOGLE_REVIEW_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-gold text-black font-bold px-8 py-3.5 rounded-lg uppercase tracking-wide hover:scale-105 transition-transform mb-4"
                                >
                                    <ExternalLink size={18} /> Leave a Google Review
                                </a>

                                <p className="text-gray-500 text-xs mb-6">
                                    You&apos;ll be redirected to Google Maps to write your review
                                </p>

                                <button
                                    onClick={handleReset}
                                    className="text-gray-500 text-sm hover:text-gold transition-colors flex items-center gap-1 mx-auto"
                                >
                                    <ArrowLeft size={14} /> Go back
                                </button>
                            </motion.div>
                        )}

                        {/* PHASE 3: Private Feedback (1-3 stars) */}
                        {phase === "private-feedback" && (
                            <motion.div
                                key="feedback"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="bg-secondary-gray border border-white/10 rounded-2xl p-8 md:p-10"
                            >
                                {/* Show selected stars */}
                                <div className="flex justify-center gap-1 mb-4">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={24}
                                            className={
                                                star <= selectedRating
                                                    ? "text-gold fill-gold"
                                                    : "text-gray-700"
                                            }
                                        />
                                    ))}
                                </div>

                                <h2 className="heading-font text-2xl font-bold mb-2 text-center">
                                    We&apos;re Sorry To Hear That
                                </h2>
                                <p className="text-gray-400 text-sm text-center mb-6">
                                    Your feedback is important to us. Please let us know what we
                                    can improve. This feedback goes directly and privately to the
                                    gym owner.
                                </p>

                                <div className="flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-lg px-4 py-2.5 mb-6 text-sm">
                                    <Shield size={16} className="text-gold shrink-0" />
                                    <span className="text-gray-300">
                                        This feedback is <strong className="text-gold">private</strong> — only
                                        the business owner can see it.
                                    </span>
                                </div>

                                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                                    <input
                                        type="text"
                                        placeholder="Your Name (optional)"
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone Number (optional)"
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email Address (optional)"
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors"
                                    />

                                    <div>
                                        <label className="text-sm text-gray-400 mb-2 block">
                                            What can we improve? *
                                        </label>
                                        <textarea
                                            placeholder="Please tell us about your experience and what we could do better..."
                                            rows={5}
                                            required
                                            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none transition-colors resize-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm text-gray-400 mb-2 block">
                                            Which area needs improvement?
                                        </label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {[
                                                "Equipment",
                                                "Cleanliness",
                                                "Trainers",
                                                "Timing",
                                                "Facilities",
                                                "Pricing",
                                                "Atmosphere",
                                                "Other",
                                            ].map((area) => (
                                                <label
                                                    key={area}
                                                    className="flex items-center gap-2 bg-black/30 border border-white/5 rounded-lg px-3 py-2 text-sm text-gray-300 cursor-pointer hover:border-gold/30 transition-colors"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        name="areas"
                                                        value={area.toLowerCase()}
                                                        className="accent-gold"
                                                    />
                                                    {area}
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full mt-2 bg-gold text-black font-bold py-3.5 rounded-lg uppercase tracking-wide hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 disabled:opacity-60"
                                    >
                                        {loading ? (
                                            <span className="animate-spin w-5 h-5 border-2 border-black/30 border-t-black rounded-full" />
                                        ) : (
                                            <>
                                                <Send size={16} /> Submit Private Feedback
                                            </>
                                        )}
                                    </button>
                                </form>

                                <button
                                    onClick={handleReset}
                                    className="text-gray-500 text-sm hover:text-gold transition-colors flex items-center gap-1 mx-auto mt-4"
                                >
                                    <ArrowLeft size={14} /> Go back and change rating
                                </button>
                            </motion.div>
                        )}

                        {/* PHASE 4: Feedback Sent Confirmation */}
                        {phase === "feedback-sent" && (
                            <motion.div
                                key="sent"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-secondary-gray border border-gold/20 rounded-2xl p-10 text-center"
                            >
                                <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <span className="text-3xl">💛</span>
                                </div>
                                <h2 className="heading-font text-2xl font-bold mb-2">
                                    Thank You For Your Feedback
                                </h2>
                                <p className="text-gray-400 mb-4">
                                    We take every bit of feedback seriously. The gym owner will
                                    personally review your comments and work on improvements.
                                </p>
                                <p className="text-gold text-sm font-medium mb-6">
                                    Your feedback is private and only visible to the business
                                    owner.
                                </p>
                                <button
                                    onClick={handleReset}
                                    className="text-gray-500 text-sm hover:text-gold transition-colors"
                                >
                                    Submit another review
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-16 bg-secondary-gray">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="heading-font text-3xl font-bold text-center mb-10">
                        How Our <span className="text-gold">Review System</span> Works
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-black/40 border border-white/5 rounded-xl p-6 text-center">
                            <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-3 heading-font text-gold font-bold text-xl">
                                1
                            </div>
                            <h3 className="font-bold text-sm mb-1">Rate Your Experience</h3>
                            <p className="text-gray-500 text-xs">
                                Tap stars to tell us how your gym experience was
                            </p>
                        </div>
                        <div className="bg-black/40 border border-white/5 rounded-xl p-6 text-center">
                            <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                <Star size={18} className="text-success fill-success" />
                            </div>
                            <h3 className="font-bold text-sm mb-1">4-5 Stars?</h3>
                            <p className="text-gray-500 text-xs">
                                You&apos;ll be directed to leave a Google review — helping
                                others find us!
                            </p>
                        </div>
                        <div className="bg-black/40 border border-white/5 rounded-xl p-6 text-center">
                            <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                <Shield size={18} className="text-gold" />
                            </div>
                            <h3 className="font-bold text-sm mb-1">Below 4 Stars?</h3>
                            <p className="text-gray-500 text-xs">
                                Your feedback is captured privately so we can improve — only the
                                owner sees it
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
