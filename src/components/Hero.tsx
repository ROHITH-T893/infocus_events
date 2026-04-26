"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck2 } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 -z-20 animate-soft-zoom">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://lh3.googleusercontent.com/aida-public/AB6AXuAKcKpNWQlp4KrwkZxcuXOXQBYqQWt2xUE39xjLOSSjPhXHQFYraYtccCQXBOoNfDE2gfdWdIIyQGSHeWSK-y6K4awt1GhEexZ2TF2_i1xNfA6eNVKCFTAYmCE8HA7GZtsI_Zx5G5cS_Sim3TvT5zTFFj5GaYLuRnSxm0sFV4Y2wCSy6z4wzx7Qndm_Jj6XEM2hqJunX_ft56XJDETtUGlS4ZXmcm77Rf05i8JL5cf9YLxzt3kfAQkd4us_qoRC9toc1yhUT-AuBho"
          className="h-full w-full object-cover"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-wedding-couple-walking-in-the-forest-41133-large.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#070605ee] via-[#110d08d4] to-[#050403ee]" />
      <div className="absolute inset-0 -z-10 grid-dots opacity-25" />

      <div className="site-shell">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="section-kicker block"
        >
          InFocus Event Management Division
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-5 max-w-4xl text-balance text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl"
        >
          We Don&apos;t Just Capture Events. We Create Them.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55 }}
          className="mt-7 max-w-2xl text-balance text-base leading-relaxed text-[#ece0cd] md:text-xl"
        >
          Luxury Wedding and Event Management in Coimbatore and Chennai with signature concepts,
          precision planning, and flawless execution.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a href="#contact" className="btn-gold gap-2">
            <CalendarCheck2 size={16} />
            Plan Your Event
          </a>
          <a href="#services" className="btn-outline gap-2">
            View Services
            <ArrowRight size={16} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-14 grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-3"
        >
          {[
            "Luxury Weddings",
            "Corporate Showcases",
            "Birthday Celebrations",
          ].map((label) => (
            <div key={label} className="surface-card rounded-2xl px-4 py-3 text-sm text-[#ecdfcb]">
              {label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
