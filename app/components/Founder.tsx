"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

export default function Founder() {
    // State to handle image loading fallback if needed
    const [imgSrc, setImgSrc] = useState("/images/founder.jpg");
    const [hasError, setHasError] = useState(false);

    const handleImageError = () => {
        if (!hasError) {
            setHasError(true);
            // Fallback to a high-quality headshot of a male professional leader
            setImgSrc("https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80");
        }
    };

    return (
        <section className="relative overflow-hidden bg-white text-[#031D44] border-t border-neutral-200">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    
                    {/* Left Column: Image Container (Asymmetrical border spacing matching the reference image) */}
                    <div className="relative pl-6 pt-6 pb-6 md:pl-12 md:pt-12 md:pb-12 lg:pl-16 lg:pt-16 lg:pb-16 flex items-stretch">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="relative w-full aspect-[4/5] md:aspect-auto md:h-full min-h-[400px] md:min-h-[550px] overflow-hidden"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={imgSrc}
                                alt="Founder Sundar Reddy"
                                onError={handleImageError}
                                className="w-full h-full object-cover grayscale-[5%] contrast-[102%]"
                            />
                        </motion.div>
                    </div>

                    {/* Right Column: Text Content */}
                    <div className="flex flex-col justify-center p-8 md:p-12 lg:p-20 border-t md:border-t-0 md:border-l border-neutral-200">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="max-w-xl"
                        >
                            {/* Small uppercase label */}
                            <span className="block text-[11px] tracking-[0.25em] text-neutral-500 font-sans font-bold uppercase mb-4">
                                Our Founder
                            </span>

                            {/* Name Heading */}
                            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#031D44] font-sans mb-6 uppercase">
                                SUNDAR REDDY
                            </h2>

                            {/* Description text using modern sans-serif medium font */}
                            <p className="text-lg sm:text-xl md:text-2xl font-medium leading-relaxed text-neutral-600 font-sans mb-8 md:mb-12">
                                Leading Cezonal Solutions Private Limited with a strong vision to create innovative, scalable, and impactful digital solutions using modern technology and creative thinking.
                            </p>

                            {/* Action link */}
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-[11px] tracking-[0.25em] text-[#08428C] font-sans font-bold uppercase group transition-colors duration-300 hover:text-[#0a66c2]"
                            >
                                Meet Sundar
                                <span className="relative flex items-center justify-center w-5 h-5 ml-2 overflow-hidden">
                                    {/* Default Arrow */}
                                    <span className="absolute transition-all duration-300 transform group-hover:translate-x-4 group-hover:opacity-0">
                                        →
                                    </span>
                                    {/* LinkedIn Icon */}
                                    <span className="absolute transition-all duration-300 transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">
                                        <Linkedin className="w-3.5 h-3.5" />
                                    </span>
                                </span>
                            </a>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
