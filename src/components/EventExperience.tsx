"use client";

import { motion } from "framer-motion";
import { CalendarDays, PenTool, Sparkles, PartyPopper } from "lucide-react";

const steps = [
  {
    label: "Plan",
    icon: CalendarDays,
    text: "We map your goals, budget, and audience to create a clear event blueprint.",
  },
  {
    label: "Design",
    icon: PenTool,
    text: "Theme creation, decor language, stage planning, and guest journey are finalized.",
  },
  {
    label: "Execute",
    icon: Sparkles,
    text: "Our team runs vendor coordination, live operations, and quality control end-to-end.",
  },
  {
    label: "Celebrate",
    icon: PartyPopper,
    text: "You enjoy a polished event while we manage every final detail behind the scenes.",
  },
];

export default function EventExperience() {
  return (
    <section id="experience" className="section-space bg-site-surface">
      <div className="site-shell">
        <motion.span
          className="section-kicker"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Event Experience
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          From Plan to Celebration, Every Detail Managed
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.label}
                className="surface-card relative rounded-2xl p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12, duration: 0.55 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2a1f12] text-[#f0bc5b]">
                    <Icon size={20} />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#debd87]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold text-white">{step.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-site-muted">{step.text}</p>

                {index < steps.length - 1 && (
                  <span className="pointer-events-none absolute -right-2 top-1/2 hidden h-[1px] w-4 bg-[#7c5d2f] md:block" />
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
