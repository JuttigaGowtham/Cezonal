
"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Hero() {

    return (
        <section className="relative flex min-h-screen items-end overflow-hidden">
            {/* Background */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&w=1800&q=80)",
                }}
            >
                <div className="absolute inset-0 bg-black/60" />
            </div>

            {/* Grid Overlay */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage:
                        "linear-gradient(to right,#ffffff22 1px,transparent 1px),linear-gradient(to bottom,#ffffff22 1px,transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Content */}
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 lg:px-16">

                <div className="max-w-3xl">
                    <h1 className="mt-8 text-5xl font-medium leading-tight text-white md:text-6xl lg:text-7xl">
                        We{" "}
                        <span className="text-cyan-400">build</span> secure
                        <br />
                        digital experiences
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300 font-medium">
                        We transform innovative ideas into secure, scalable, and modern
                        digital solutions. From cloud infrastructure to AI-powered
                        applications, we help businesses grow with confidence.
                    </p>

                    {/* <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="/">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <Button variant="outline" size="lg">
              View Projects
            </Button>
          </div> */}
                </div>
            </div>
        </section>
    );
}
