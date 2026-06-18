"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Footer() {
    const [scrollY, setScrollY] = useState(0);
    const [footerOffset, setFooterOffset] = useState(1200);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        const updateOffset = () => {
            const footerElement = document.getElementById("main-footer");
            if (footerElement) {
                setFooterOffset(footerElement.offsetTop - window.innerHeight);
            }
        };
        updateOffset();
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", updateOffset, { passive: true });
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", updateOffset);
        };
    }, []);

    return (
        <footer id="main-footer" className="w-full bg-[#121212] text-[#E7E3DE] flex flex-col">
            {/* Repeating Marquee Ticker */}
            <div className="relative w-full overflow-hidden bg-[#08428C] py-4 text-white border-b border-black/10 select-none">
                <div className="flex animate-marquee whitespace-nowrap">
                    <div className="flex shrink-0 items-center justify-around gap-12 text-xs sm:text-sm font-bold uppercase tracking-[0.25em] font-mono pr-12">
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                    </div>
                    <div className="flex shrink-0 items-center justify-around gap-12 text-xs sm:text-sm font-bold uppercase tracking-[0.25em] font-mono pr-12" aria-hidden="true">
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                        <span>@CEZONAL</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto w-full px-6 pt-24 pb-16 md:pt-36 md:pb-24 lg:px-8 flex flex-col gap-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-12 md:gap-8 items-start">
                    {/* Brand Name */}
                    <div
                        className="col-span-1 sm:col-span-2 md:col-span-6 lg:col-span-7 transition-all duration-100 ease-out"
                        style={{
                            transform: `translateY(${Math.max(-50, Math.min(50, (scrollY - footerOffset) * -0.06))}px)`,
                        }}
                    >
                        <h1 className="text-[16vw] md:text-[9.5vw] lg:text-[9vw] font-black tracking-[-0.03em] text-[#E7E3DE] leading-none select-none uppercase font-sans">
                            CEZONAL
                        </h1>
                        <p className="mt-4 text-xs md:text-4xl font-sans tracking-[0.35em] text-[#E7E3DE]/40 uppercase select-none font-bold">
                            SOLUTIONS
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <div
                        className="col-span-1 md:col-span-3 lg:col-span-2 flex flex-col gap-4 font-sans text-xs tracking-[0.18em] font-bold text-[#E7E3DE]/70 md:mt-2 transition-all duration-100 ease-out"
                        style={{
                            transform: `translateY(${Math.max(-35, Math.min(35, (scrollY - footerOffset) * -0.04))}px)`,
                        }}
                    >
                        <Link href="/" className="hover:text-white transition-colors duration-200 uppercase">
                            HOME
                        </Link>
                        <Link href="/about" className="hover:text-white transition-colors duration-200 uppercase">
                            ABOUT
                        </Link>
                        <Link href="/solutions" className="hover:text-white transition-colors duration-200 uppercase">
                            SOLUTIONS
                        </Link>
                        <Link href="/contact" className="hover:text-white transition-colors duration-200 uppercase">
                            CONTACT
                        </Link>
                    </div>

                    {/* Contact & Socials */}
                    <div
                        className="col-span-1 md:col-span-3 lg:col-span-3 flex flex-col gap-6 font-sans text-[11px] tracking-[0.12em] text-[#E7E3DE]/70 md:items-end md:text-right md:mt-2 transition-all duration-100 ease-out"
                        style={{
                            transform: `translateY(${Math.max(-25, Math.min(25, (scrollY - footerOffset) * -0.02))}px)`,
                        }}
                    >
                        <div className="flex flex-col gap-1.5">
                            <p className="uppercase font-bold tracking-widest text-[9px] text-[#E7E3DE]/40 select-none mb-1">
                                CONTACT
                            </p>
                            <p className="font-semibold text-[#E7E3DE]/80 hover:text-white transition-colors duration-150">
                                <a href="mailto:hr@cezonalsolutions.com">hr@cezonalsolutions.com</a>
                            </p>
                            <p className="font-semibold text-[#E7E3DE]/80 hover:text-white transition-colors duration-150">
                                <a href="tel:+919347768947">+91 9347768947</a>
                            </p>
                            <p className="font-semibold text-[#E7E3DE]/80 leading-relaxed mt-1">
                                Tanuku, Andhra Pradesh-534211
                            </p>
                        </div>

                        <div className="flex gap-3 md:justify-end mt-2">
                            {/* Instagram */}
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 rounded-full border border-[#E7E3DE]/30 flex items-center justify-center hover:border-[#E7E3DE] hover:text-white transition-all duration-200 text-[#E7E3DE]/80"
                                aria-label="Instagram"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                            </a>
                            {/* Google */}
                            <a
                                href="https://google.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 rounded-full border border-[#E7E3DE]/30 flex items-center justify-center hover:border-[#E7E3DE] hover:text-white transition-all duration-200 text-[#E7E3DE]/80"
                                aria-label="Google"
                            >
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.585 0-6.5-2.915-6.5-6.5s2.915-6.5 6.5-6.5c1.583 0 3.024.574 4.143 1.517l3.058-3.058C19.263 2.155 16.035 1 12.24 1 5.922 1 12 5.922 12 12s4.922 11 11.24 11c5.962 0 10.962-4.19 10.962-11 0-.727-.082-1.425-.224-2.1H12.24z" />
                                </svg>
                            </a>
                            {/* Twitter/X */}
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 rounded-full border border-[#E7E3DE]/30 flex items-center justify-center hover:border-[#E7E3DE] hover:text-white transition-all duration-200 text-[#E7E3DE]/80"
                                aria-label="Twitter X"
                            >
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Crossed Zigzag Divider */}
                <div className="w-full text-[#E7E3DE]/20 select-none">
                    <svg className="w-full h-3" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="zigzag-pattern" width="16" height="8" patternUnits="userSpaceOnUse">
                                <path
                                    d="M 0 4 L 4 0 L 8 4 L 12 8 L 16 4 M 0 4 L 4 8 L 8 4 L 12 0 L 16 4"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#zigzag-pattern)" />
                    </svg>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 font-sans text-[9px] tracking-[0.12em] text-[#E7E3DE]/40 font-medium">
                    <p className="uppercase">Copyright © 2026 Cezonal. All rights reserved.</p>
                    <p className="uppercase">
                        Created by <span className="hover:text-[#E7E3DE] transition-colors duration-200 cursor-pointer font-semibold">Teel</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
