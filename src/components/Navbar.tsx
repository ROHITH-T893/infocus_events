"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, PhoneCall, X } from "lucide-react";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "border-b border-[#4a361d] bg-[#0f0d0acc] py-3 backdrop-blur-xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="site-shell flex items-center justify-between gap-4">
        <a href="#home" className="group">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e5b466]">InFocus</p>
          <h2 className="text-base font-semibold uppercase tracking-[0.2em] text-white transition-colors group-hover:text-[#f0bc5b] md:text-lg">
            Event Division
          </h2>
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7cab4] transition-colors hover:text-[#f0bc5b]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn-gold hidden md:inline-flex">
          Plan Your Event
        </a>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#644d2d] text-[#f0bc5b] md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-0 top-full w-full border-b border-[#4a361d] bg-[#0f0d0af2] p-6 md:hidden"
          >
            <ul className="flex flex-col items-start gap-5">
              {navItems.map((item) => (
                <li key={item.href} className="w-full">
                  <a
                    href={item.href}
                    className="block border-b border-[#2b2218] pb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#efe3d0]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <a href="tel:+919841168089" className="btn-gold mt-2 w-full gap-2">
                <PhoneCall size={16} />
                Call Team
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
