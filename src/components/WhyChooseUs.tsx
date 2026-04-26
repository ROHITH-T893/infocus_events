"use client";

import { motion } from "framer-motion";
import { Clapperboard, Gem, ShieldCheck, Users } from "lucide-react";

const reasons = [
  {
    title: "Cinematic Execution",
    description: "High-impact event flow, transitions, and audience moments designed to feel cinematic.",
    icon: Clapperboard,
  },
  {
    title: "Professional Team",
    description: "Specialized planners, production experts, and on-ground coordinators working in sync.",
    icon: Users,
  },
  {
    title: "End-to-End Management",
    description: "From venue and decor to timeline, hospitality, and artist management under one roof.",
    icon: ShieldCheck,
  },
  {
    title: "Premium Experience",
    description: "Sophisticated visual style, elite vendor network, and detail-driven guest experience.",
    icon: Gem,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-space bg-site-surface">
      <div className="site-shell">
        <motion.span
          className="section-kicker"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Why Choose InFocus
        </motion.span>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Built for Premium Celebrations and Brand Events
        </motion.h2>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.article
                key={reason.title}
                className="surface-card rounded-2xl p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2a1f12] text-[#f0bc5b]">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 text-xl text-white">{reason.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-site-muted">{reason.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
