"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop;
      if (scrollPos > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    handleScroll(); // Check scroll position immediately on mount
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-transparent py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Brand Logo & Name (Left) */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2 group">
              {/* Logo Mark: matching CodeDale style circle with white C shape inside */}
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#08428C] transition-transform duration-200 group-hover:scale-105">
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c4.58 0 8.44-3.07 9.54-7.25h-3.15C17.44 16.61 14.94 18 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c2.94 0 5.44 1.39 6.39 3.25h3.15C20.44 5.07 16.58 2 12 2z" />
                  <circle cx="12" cy="12" r="3.2" />
                </svg>
              </div>
              {/* Brand Name */}
              <span className={`text-xl font-bold tracking-tight font-sans transition-colors duration-300 ${isScrolled ? 'text-[#08428C]' : 'text-white'}`}>
                Cezonal <span className={`font-semibold transition-colors duration-300 ${isScrolled ? 'text-neutral-800' : 'text-white/80'}`}>Solutions</span>
              </span>
            </Link>
          </div>

          {/* Navigation Links Capsule (Middle) - Precise replica of image */}
          <div className="hidden md:flex items-center gap-7 bg-white border border-neutral-200/40 rounded-full px-8 py-2.5 shadow-[0_5px_15px_-3px_rgba(0,0,0,0.04),0_4px_6px_-2px_rgba(0,0,0,0.02)]">
            <Link
              href="/register"
              className="text-sm font-semibold text-[#031D44]/75 hover:text-[#08428C] transition-colors duration-200"
            >
              Register
            </Link>
            <Link
              href="/login"
              className="text-sm font-semibold text-[#031D44]/75 hover:text-[#08428C] transition-colors duration-200"
            >
              Login
            </Link>
          </div>

          {/* Book a Call Action Button (Right) - Precise replica of image */}
          <div className="hidden md:block">
            <Link
              href="/book-a-call"
              className="inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full text-[13px] font-bold text-neutral-950 bg-white hover:bg-neutral-50 transition-all duration-200 group shadow-[0_4px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.08)] border border-neutral-200/80 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Book a Call</span>
              {/* Lighter circular arrow icon container */}
              <span className="w-7 h-7 flex items-center justify-center rounded-full bg-neutral-950 group-hover:bg-neutral-800 transition-colors">
                {/* Arrow up-right ↗ icon path */}
                <svg
                  className="w-3.5 h-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                  />
                </svg>
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className={`inline-flex items-center justify-center p-2 rounded-full border transition-all duration-300 shadow-sm focus:outline-none ${
                isScrolled
                  ? "text-neutral-800 hover:bg-white/80 border-neutral-300/50"
                  : "text-white hover:bg-white/10 border-white/20"
              }`}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg
                  className="block h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="block h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden transition-all duration-350 ease-in-out overflow-hidden ${
          isOpen ? "max-h-80 opacity-100 mt-2" : "max-h-0 opacity-0 pointer-events-none"
        }`}
        id="mobile-menu"
      >
        <div className="px-4 pt-2 pb-4 space-y-2 bg-[#EAEDF0] border-t border-neutral-300/30 mx-4 rounded-2xl shadow-lg">
          <Link
            href="/register"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 rounded-xl text-base font-semibold text-neutral-700 hover:bg-white hover:text-[#08428C] transition-all duration-150"
          >
            Register
          </Link>
          <Link
            href="/login"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 rounded-xl text-base font-semibold text-neutral-700 hover:bg-white hover:text-[#08428C] transition-all duration-150"
          >
            Login
          </Link>
          <div className="pt-2 border-t border-neutral-300/40">
            <Link
              href="/book-a-call"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-full text-base font-bold text-neutral-950 bg-white hover:bg-neutral-50 border border-neutral-200/80 shadow-sm transition-all duration-150"
            >
              <span>Book a Call</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
