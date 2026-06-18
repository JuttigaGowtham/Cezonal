"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [brief, setBrief] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email) return;

        setIsSubmitting(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setIsSubmitted(true);

        // Reset form
        setName("");
        setEmail("");
        setBrief("");
    };

    return (
        <section className="relative overflow-hidden bg-white text-[#031D44] py-24 md:py-32 border-t border-neutral-300/60">
            {/* Background deign elements */}
            {/* Radial glow in the bottom-right */}
            <div className="absolute right-0 bottom-0 w-[450px] h-[450px] bg-gradient-to-tr from-orange-400/20 to-pink-500/25 blur-[120px] rounded-full pointer-events-none z-0" />
            
            {/* Abstract wireframe lines */}
            <div className="absolute top-10 left-10 w-[550px] h-[550px] border border-neutral-300/40 rounded-full opacity-40 pointer-events-none z-0" />
            <div className="absolute top-28 left-36 w-[350px] h-[350px] border border-neutral-300/30 rounded-full opacity-30 pointer-events-none z-0" />
            <div className="absolute -bottom-20 right-1/4 w-[400px] h-[400px] border border-neutral-300/40 rounded-full opacity-35 pointer-events-none z-0" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
                {/* Big Typographic Heading: LETS TALK */}
                <div className="mb-16 md:mb-20 select-none flex flex-col gap-2 md:gap-4">
                    <motion.h2 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="text-[14vw] md:text-[11vw] font-black tracking-tighter leading-none text-neutral-900 uppercase font-sans"
                    >
                        Lets
                    </motion.h2>
                    <motion.h2 
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="text-[14vw] md:text-[11vw] font-black tracking-tighter leading-none text-neutral-900 uppercase font-sans md:pl-28"
                    >
                        Talk
                    </motion.h2>
                </div>

                {/* Contact Form Card */}
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="relative max-w-4xl mx-auto mt-[-2vw] bg-[#FAF9F6] rounded-[32px] p-8 md:p-12 lg:p-14 border border-neutral-300/50 shadow-2xl shadow-black/5"
                >
                    <AnimatePresence mode="wait">
                        {!isSubmitted ? (
                            <motion.form
                                key="contact-form"
                                onSubmit={handleSubmit}
                                initial={{ opacity: 1 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-8"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Name Input */}
                                    <div className="space-y-3">
                                        <label htmlFor="name" className="block text-[11px] tracking-[0.2em] font-bold text-neutral-500 uppercase font-sans">
                                            What&apos;s your name?
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="FULL NAME"
                                            className="w-full bg-[#EAEAEA]/60 focus:bg-white border-b border-neutral-300 focus:border-[#08428C] px-5 py-4 rounded-xl text-[14px] text-neutral-800 placeholder-neutral-400 font-sans font-medium outline-none transition-all duration-300"
                                        />
                                    </div>

                                    {/* Email Input */}
                                    <div className="space-y-3">
                                        <label htmlFor="email" className="block text-[11px] tracking-[0.2em] font-bold text-neutral-500 uppercase font-sans">
                                            What&apos;s your email?
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="YOUR@EMAIL.COM"
                                            className="w-full bg-[#EAEAEA]/60 focus:bg-white border-b border-neutral-300 focus:border-[#08428C] px-5 py-4 rounded-xl text-[14px] text-neutral-800 placeholder-neutral-400 font-sans font-medium outline-none transition-all duration-300"
                                        />
                                    </div>
                                </div>

                                {/* Brief Input */}
                                <div className="space-y-3">
                                    <label htmlFor="brief" className="block text-[11px] tracking-[0.2em] font-bold text-neutral-500 uppercase font-sans">
                                        What&apos;s your brief?
                                    </label>
                                    <textarea
                                        id="brief"
                                        rows={4}
                                        value={brief}
                                        onChange={(e) => setBrief(e.target.value)}
                                        placeholder="WRITE YOUR BRIEF HERE IN NO MORE THAN FIVE HUNDRED WORDS..."
                                        className="w-full bg-[#EAEAEA]/60 focus:bg-white border-b border-neutral-300 focus:border-[#08428C] px-5 py-4 rounded-xl text-[14px] text-neutral-800 placeholder-neutral-400 font-sans font-medium outline-none resize-none transition-all duration-300"
                                    />
                                </div>

                                {/* Submit Button */}
                                <div className="flex justify-end pt-4">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="inline-flex items-center justify-center px-10 py-4.5 rounded-full text-[12px] font-bold text-white bg-[#08428C] hover:bg-neutral-800 active:scale-98 transition-all duration-200 tracking-[0.2em] uppercase select-none cursor-pointer disabled:opacity-50"
                                    >
                                        {isSubmitting ? "Sending..." : "Submit"}
                                        <span className="inline-block ml-3 transition-transform duration-200 transform hover:translate-x-1">→</span>
                                    </button>
                                </div>
                            </motion.form>
                        ) : (
                            <motion.div
                                key="success-message"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className="py-16 text-center space-y-6"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600">
                                    <svg viewBox="0 0 24 24" className="w-8 h-8 fill-none stroke-current stroke-2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold font-sans text-neutral-900">Enquiry Sent Successfully</h3>
                                    <p className="text-neutral-500 font-sans font-medium max-w-md mx-auto leading-relaxed">
                                        Thank you for reaching out. We have received your brief and will get back to you shortly.
                                    </p>
                                </div>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="inline-flex items-center justify-center px-8 py-3 rounded-full text-[11px] font-bold text-[#08428C] border border-[#08428C]/20 hover:bg-[#08428C]/5 transition-colors duration-200 tracking-[0.15em] uppercase cursor-pointer"
                                >
                                    Send Another Brief
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
