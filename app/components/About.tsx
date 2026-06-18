"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const cardsData = [
    {
        type: "web-dev",
        badgeType: "development",
        title: "Web Development",
        description: "Modern websites with fast performance and clean UI experience.",
    },
    {
        type: "ai",
        badge: "Intelligence",
        badgeType: "intelligence",
        title: "Artificial Intelligence",
        description: "AI automation and smart systems powered by intelligent technology.",
    },
    {
        type: "security",
        badge: "Protection",
        badgeType: "protection",
        title: "Cyber Security",
        description: "Advanced protection systems to secure digital assets.",
    },
    {
        type: "app-dev",
        badge: "Mobile App",
        badgeType: "mobile-app",
        title: "App Development",
        description: "Powerful Android and iOS applications with premium UX.",
    },
    {
        type: "game-design",
        badge: "Creative",
        badgeType: "creative",
        title: "Game Designing",
        description: "Interactive and immersive gaming experiences for users.",
    },
    {
        type: "logo-design",
        badge: "Branding",
        badgeType: "branding",
        title: "Logo Designing",
        description: "Creative brand identities with modern visual design.",
    },
    {
        type: "support",
        badge: "Support",
        badgeType: "support",
        title: "Customer Support",
        description: "Reliable support systems focused on customer satisfaction.",
    },
    {
        type: "graphic-design",
        badge: "Artistic",
        badgeType: "artistic",
        title: "Graphic Designing",
        description: "Creative visual designs for branding, marketing, and digital presence.",
    },
    {
        type: "media",
        badge: "Production",
        badgeType: "production",
        title: "Video & Photo Production",
        description: "Cinematic reels, photography, ads, and creative brand visuals.",
    },

];

export default function About() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const getBadgeStyles = (badgeType: string) => {
        switch (badgeType) {
            case "development":
                return "bg-blue-50 text-blue-600 border border-blue-100";
            case "intelligence":
                return "bg-purple-50 text-purple-600 border border-purple-100";
            case "protection":
                return "bg-rose-50 text-rose-600 border border-rose-100";
            case "mobile-app":
                return "bg-emerald-50 text-emerald-600 border border-emerald-100";
            case "creative":
                return "bg-orange-50 text-orange-600 border border-orange-100";
            case "branding":
                return "bg-pink-50 text-pink-600 border border-pink-100";
            case "support":
                return "bg-teal-50 text-teal-600 border border-teal-100";
            case "artistic":
                return "bg-fuchsia-50 text-fuchsia-600 border border-fuchsia-100";
            case "production":
                return "bg-amber-50 text-amber-600 border border-amber-100";
            case "strategy":
                return "bg-indigo-50 text-indigo-600 border border-indigo-100";
            default:
                return "bg-neutral-50 text-neutral-600 border border-neutral-250";
        }
    };

    const renderGraphic = (type: string) => {
        switch (type) {
            case "web-dev":
                return (
                    <div className="w-full h-full relative flex items-center justify-center p-4">
                        <div className="relative w-full h-full">
                            <Image
                                src="/web.jpg"
                                alt="Web Development"
                                fill
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>
                    </div>
                );
            case "ai":
                return (
                    <div className="w-full h-full relative flex items-center justify-center p-4">
                        <div className="relative w-full h-full">
                            <Image
                                src="/images/Ai.jpg"
                                alt="Artificial Intelligence"
                                fill
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>
                    </div>
                );
            case "security":
                return (
                    <div className="w-full h-full relative flex items-center justify-center p-4">
                        <div className="relative w-full h-full">
                            <Image
                                src="/images/cyber.jpg"
                                alt="Cyber Security"
                                fill
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>
                    </div>
                );
            case "app-dev":
                return (
                    <div className="w-full h-full relative flex items-center justify-center p-4">
                        <div className="relative w-full h-full">
                            <Image
                                src="/images/mobile.jpg"
                                alt="App Development"
                                fill
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>
                    </div>
                );
            case "game-design":
                return (
                    <div className="w-full h-full relative flex items-center justify-center p-4">
                        <div className="relative w-full h-full">
                            <Image
                                src="/images/game.jpg"
                                alt="Game Designing"
                                fill
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>
                    </div>
                );
            case "logo-design":
                return (
                    <div className="w-full h-full relative flex items-center justify-center p-4">
                        <div className="relative w-full h-full">
                            <Image
                                src="/images/logo.jpg"
                                alt="Logo Designing"
                                fill
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>
                    </div>
                );
            case "support":
                return (
                    <div className="w-full h-full relative flex items-center justify-center p-4">
                        <div className="relative w-full h-full">
                            <Image
                                src="/images/customer.jpg"
                                alt="Customer Support"
                                fill
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>
                    </div>
                );
            case "graphic-design":
                return (
                    <div className="w-full h-full relative flex items-center justify-center p-4">
                        <div className="relative w-full h-full">
                            <Image
                                src="/images/graphics.jpg"
                                alt="Graphic Designing"
                                fill
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>
                    </div>
                );
            case "media":
                return (
                    <div className="w-full h-full relative flex items-center justify-center p-4">
                        <div className="relative w-full h-full">
                            <Image
                                src="/images/video.jpg"
                                alt="Video & Photo Production"
                                fill
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <section id="about" className="relative w-full bg-white text-neutral-900 py-28 md:py-36 overflow-hidden border-t border-neutral-100">

            {/* Parallax Background Blob 1 */}
            <div
                className="absolute top-1/4 -left-64 w-[500px] h-[500px] rounded-full bg-sky-100/50 blur-[100px] pointer-events-none transition-transform duration-75 ease-out"
                style={{
                    transform: `translateY(${scrollY * -0.06}px)`,
                }}
            />

            {/* Parallax Background Blob 2 */}
            <div
                className="absolute bottom-1/4 -right-64 w-[600px] h-[600px] rounded-full bg-indigo-50/50 blur-[120px] pointer-events-none transition-transform duration-75 ease-out"
                style={{
                    transform: `translateY(${scrollY * 0.04}px)`,
                }}
            />

            {/* SVG Background Dot Grid Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#08428c_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-[0.02] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

                {/* Header Section */}
                <div
                    className="max-w-3xl mb-24 transition-transform duration-75 ease-out"
                    style={{
                        transform: `translateY(${Math.max(-40, scrollY * -0.02)}px)`,
                    }}
                >

                    <h2 className="text-4xl font-black tracking-tight text-neutral-900 sm:text-5xl md:text-6xl leading-[1.08] font-medium">
                        Digital Services Crafted For <span className="text-[#08428C] block sm:inline">Modern Businesses</span>
                    </h2>
                    <p className="mt-8 text-lg md:text-xl text-neutral-600 leading-relaxed font-medium max-w-2xl font-sans">
                        We build innovative digital products, scalable platforms, and intelligent business solutions with modern technologies.
                    </p>
                </div>

                {/* Staggered Parallax Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {cardsData.map((card, index) => {
                        const columnOffset = (index % 3) * 15;
                        const scrollTranslation = scrollY * 0.015 * (index % 3 + 1);

                        return (
                            <div
                                key={index}
                                className="transition-transform duration-100 ease-out"
                                style={{
                                    transform: `translateY(${Math.max(-30, scrollTranslation - columnOffset)}px)`,
                                }}
                            >
                                <div className="group flex flex-col bg-white rounded-[32px] border border-neutral-100 p-5 hover:border-neutral-200/80 hover:shadow-[0_20px_50px_rgba(8,66,140,0.05)] transition-all duration-300 hover:-translate-y-2">
                                    {/* Visual Container */}
                                    <div className="w-full h-[220px] bg-neutral-50 rounded-[24px] border border-neutral-100/70 flex items-center justify-center overflow-hidden transition-colors group-hover:bg-neutral-100/50 duration-350">
                                        {renderGraphic(card.type)}
                                    </div>

                                    {/* Badge Pill */}
                                    <div className="mt-5">
                                        <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase font-sans border ${getBadgeStyles(card.badgeType)}`}>
                                            {card.badge}
                                        </span>
                                    </div>

                                    {/* Text Content */}
                                    <h3 className="text-[19px] font-bold text-neutral-900 mt-3.5 group-hover:text-[#08428C] transition-colors duration-200 font-sans tracking-tight">
                                        {card.title}
                                    </h3>
                                    <p className="text-[13px] text-neutral-500 leading-relaxed font-sans font-medium mt-2">
                                        {card.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
