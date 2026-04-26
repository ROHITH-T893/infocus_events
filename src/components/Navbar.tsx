"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-black/80 backdrop-blur-xl py-4 border-b border-white/5" : "bg-transparent py-8"
      }`}
    >
      <div className="container flex justify-between items-center">
        <div className="text-xl font-serif tracking-[0.3em] text-primary">
          INFOCUS-THESTUDIO
        </div>

        <ul className="hidden md:flex items-center space-x-12">
          {["Portfolio", "Services", "About", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="label-caps text-on-surface/70 hover:text-primary transition-colors duration-300"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button className="hidden md:block btn-primary px-8 py-3">
          Book Now
        </button>

        <button 
          className="md:hidden text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined text-3xl">
            {isMobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black border-b border-white/10 p-8 md:hidden"
          >
            <ul className="flex flex-col space-y-6 items-center">
              {["Portfolio", "Services", "About", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="label-caps text-xl text-on-surface hover:text-primary"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item}
                  </a>
                </li>
              ))}
              <button className="btn-primary w-full mt-4">
                Book Now
              </button>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .container {
          max-width: 1920px;
          padding: 0 4rem;
        }
        @media (max-width: 768px) {
          .container {
            padding: 0 1.5rem;
          }
        }
      `}</style>
    </nav>
  );
}
