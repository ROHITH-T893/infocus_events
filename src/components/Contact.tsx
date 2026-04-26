"use client";

import { motion } from "framer-motion";

export default function Contact() {
  const whatsappNumber = "+919841168089";
  const whatsappMessage = encodeURIComponent("Hi, I'm interested in booking a session with InFocus-TheStudio!");

  return (
    <section id="contact" className="section bg-[#131313]">
      <div className="container max-w-4xl">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="label-caps text-primary mb-6 block"
          >
            Inquiry
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl text-white"
          >
            Reserve Your Date
          </motion.h2>
          <p className="text-on-surface-variant mt-8 max-w-xl mx-auto">
            We accept a limited number of commissions per year to ensure unparalleled quality and attention to detail.
          </p>
        </div>

        <form className="space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="relative group">
              <label className="label-caps text-[10px] text-primary/50 absolute -top-6 left-0 transition-all group-focus-within:text-primary">
                Name(s)
              </label>
              <input
                type="text"
                placeholder="e.g., Sarah & James"
                className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-primary transition-colors text-white font-sans"
              />
            </div>
            <div className="relative group">
              <label className="label-caps text-[10px] text-primary/50 absolute -top-6 left-0 transition-all group-focus-within:text-primary">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+91"
                className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-primary transition-colors text-white font-sans"
              />
            </div>
          </div>

          <div className="relative group">
            <label className="label-caps text-[10px] text-primary/50 absolute -top-6 left-0 transition-all group-focus-within:text-primary">
              Event Date & Location
            </label>
            <input
              type="text"
              placeholder="e.g., Dec 12, 2024 - Coimbatore"
              className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-primary transition-colors text-white font-sans"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-8 pt-8">
            <button
              type="button"
              className="btn-primary flex-1 py-6"
            >
              Submit Inquiry
            </button>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 border border-white/10 py-6 text-center label-caps hover:border-[#25D366] hover:text-[#25D366] transition-all duration-300 flex items-center justify-center gap-4"
            >
              <span className="material-symbols-outlined text-xl">chat</span>
              WhatsApp Us
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
