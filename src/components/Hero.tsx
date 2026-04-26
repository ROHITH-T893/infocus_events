"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://lh3.googleusercontent.com/aida-public/AB6AXuAKcKpNWQlp4KrwkZxcuXOXQBYqQWt2xUE39xjLOSSjPhXHQFYraYtccCQXBOoNfDE2gfdWdIIyQGSHeWSK-y6K4awt1GhEexZ2TF2_i1xNfA6eNVKCFTAYmCE8HA7GZtsI_Zx5G5cS_Sim3TvT5zTFFj5GaYLuRnSxm0sFV4Y2wCSy6z4wzx7Qndm_Jj6XEM2hqJunX_ft56XJDETtUGlS4ZXmcm77Rf05i8JL5cf9YLxzt3kfAQkd4us_qoRC9toc1yhUT-AuBho"
          className="w-full h-full object-cover opacity-60"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-wedding-couple-walking-in-the-forest-41133-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black z-10" />
      </div>

      <div className="relative z-20 text-center container max-w-6xl px-4">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="label-caps text-primary mb-6 block"
        >
          Luxury Wedding Photography & Cinematography
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="text-6xl md:text-9xl font-serif text-white mb-12 tracking-tight"
        >
          Capturing Emotions, <br />
          <span className="italic font-light text-primary/80">Not Just Moments</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="w-[100px] h-[1px] bg-primary mx-auto mb-12"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          <button className="btn-primary px-12 py-5 text-sm">
            Experience the Legacy
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20"
      >
        <div className="w-[1px] h-[80px] bg-gradient-to-b from-primary to-transparent" />
        <span className="label-caps text-[10px] text-primary/50 vertical-text">Scroll</span>
      </motion.div>

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}</style>
    </section>
  );
}
