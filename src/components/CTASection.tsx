"use client";

import { motion } from "framer-motion";
import { MessageCircleMore, PhoneCall, Presentation } from "lucide-react";

const whatsappLink =
  "https://wa.me/919841168089?text=Hi%20InFocus%20Team%2C%20I%20want%20to%20plan%20an%20event.";

export default function CTASection() {
  return (
    <section className="section-space bg-site-surface">
      <div className="site-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="surface-card grid-dots rounded-3xl p-8 md:p-12"
        >
          <p className="section-kicker">Ready to Start</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white md:text-5xl">
            Let&apos;s Plan Your Perfect Event
          </h2>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+919841168089" className="btn-gold gap-2">
              <PhoneCall size={16} />
              Call Now
            </a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-outline gap-2">
              <MessageCircleMore size={16} />
              WhatsApp
            </a>
            <a href="#contact" className="btn-outline gap-2">
              <Presentation size={16} />
              Book Consultation
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
