"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck2 } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-screen items-center overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2200&q=80')",
        }}
      />

      <div className="absolute inset-0 z-10 bg-[linear-gradient(to_right,rgba(0,0,0,0.9),rgba(0,0,0,0.65),rgba(0,0,0,0.45))] md:bg-[linear-gradient(to_right,rgba(0,0,0,0.82),rgba(0,0,0,0.5),rgba(0,0,0,0.3))]" />

      <div className="site-shell relative z-20 py-24 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-[560px]"
        >
          <span className="section-kicker inline-flex rounded-full border border-[#d4a15766] bg-black/35 px-4 py-2 text-[11px]">
            InFocus Event Studio
          </span>

          <h1 className="mt-5 text-balance text-[2rem] font-bold leading-[1.08] text-white sm:text-[2.5rem] md:text-[3rem]">
            We Design &amp; Execute <span className="bg-gradient-to-r from-[#f6d39e] to-[#d8a347] bg-clip-text text-transparent">Premium</span> Events
          </h1>

          <p className="mt-5 max-w-[540px] text-sm leading-relaxed text-[#eadfcf] sm:text-base">
            From weddings to corporate experiences, we create seamless and unforgettable events.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#contact" className="btn-gold w-full gap-2 sm:w-auto">
              <CalendarCheck2 size={16} />
              Plan Your Event
            </a>
            <a href="#services" className="btn-outline w-full gap-2 sm:w-auto">
              View Services
              <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
