"use client";

import { motion } from "framer-motion";
import { MessageCircleMore } from "lucide-react";

export default function Contact() {
  const whatsappNumber = "919841168089";
  const whatsappMessage = encodeURIComponent(
    "Hi InFocus Team, I want to book an event consultation."
  );

  return (
    <section id="contact" className="section-space bg-site-bg">
      <div className="site-shell">
        <div className="mx-auto max-w-4xl">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-kicker"
          >
            Contact and Booking
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Share Your Event Details
          </motion.h2>

          <p className="section-copy">
            Our planners will get back with a tailored proposal, timeline, and consultation slot.
          </p>

          <form className="surface-card mt-10 rounded-3xl p-6 md:p-10">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <label className="text-xs font-semibold uppercase tracking-[0.16em] text-[#debd87]">
                Name
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[#4a361d] bg-[#120f0b] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#d8a347]"
                />
              </label>

              <label className="text-xs font-semibold uppercase tracking-[0.16em] text-[#debd87]">
                Phone
                <input
                  type="tel"
                  placeholder="+91"
                  className="mt-2 w-full rounded-xl border border-[#4a361d] bg-[#120f0b] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#d8a347]"
                />
              </label>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <label className="text-xs font-semibold uppercase tracking-[0.16em] text-[#debd87]">
                Event Type
                <select className="mt-2 w-full rounded-xl border border-[#4a361d] bg-[#120f0b] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#d8a347]">
                  <option>Wedding Event</option>
                  <option>Birthday Event</option>
                  <option>Corporate Event</option>
                  <option>Engagement and Pre-wedding</option>
                </select>
              </label>

              <label className="text-xs font-semibold uppercase tracking-[0.16em] text-[#debd87]">
                Event Date
                <input
                  type="date"
                  className="mt-2 w-full rounded-xl border border-[#4a361d] bg-[#120f0b] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#d8a347]"
                />
              </label>
            </div>

            <div className="mt-8 flex flex-col gap-3 md:flex-row">
              <button type="button" className="btn-gold flex-1">
                Book Consultation
              </button>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex flex-1 items-center justify-center gap-2"
              >
                <MessageCircleMore size={16} />
                WhatsApp Team
              </a>
            </div>
          </form>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#f0bc5b] transition-colors hover:text-[#ffd58f]"
          >
            <MessageCircleMore size={16} />
            Need quick support? Chat instantly on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
