"use client";

import { motion } from "framer-motion";

const internshipPillars = [
    {
        id: 1,
        title: "LIVE PROJECT EXPERIENCE & WEB, AI, CLOUD TRAINING",
    },
    {
        id: 2,
        title: "PROFESSIONAL MENTORSHIP & CAREER GROWTH SUPPORT",
    },
    {
        id: 3,
        title: "TEAM COLLABS & INDUSTRY WORKFLOW TRAINING",
    },
];

export default function Internship() {
    return (
        <section className="relative overflow-hidden bg-[#08428C] text-white py-24 md:py-32">
            {/* Background ambient lighting/glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent_60%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.05),transparent_40%)] pointer-events-none" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="max-w-3xl"
                    >
                        <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-white leading-[1.1] font-sans">
                            Learn Real Skills With Professional Internship Training
                        </h2>

                        <p className="mt-6 text-lg text-white/80 leading-relaxed font-sans font-medium">
                            We provide practical internship programs for college students with real project experience, modern technologies, teamwork, communication, and industry-level workflow training.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="flex-shrink-0"
                    >
                        <a
                            href="#register"
                            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-[14px] font-bold text-[#08428C] bg-white hover:bg-neutral-100 transition-all duration-200 shadow-lg shadow-black/10 hover:-translate-y-0.5 active:translate-y-0 select-none"
                        >
                            Apply Now
                        </a>
                    </motion.div>
                </div>

                {/* Pillars Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {internshipPillars.map((pillar, index) => {
                        return (
                            <motion.div
                                key={pillar.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                                viewport={{ once: true }}
                                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                                className="flex flex-col justify-end min-h-[460px] sm:min-h-[520px] p-8 sm:p-10 rounded-[28px] bg-[#FAF9F6] shadow-xl shadow-black/10 group cursor-pointer border border-white/10"
                            >
                                {/* Big Typographic Title */}
                                <h3 className="text-3xl sm:text-[36px] lg:text-[42px] font-black text-[#031D44] tracking-tight uppercase leading-[1.08] text-left group-hover:text-[#08428C] transition-colors duration-300">
                                    {pillar.title}
                                </h3>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Carousel indicators at the bottom */}


            </div>
        </section>
    );
}
