"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function StudioDifference() {
  const points = [
    {
      title: "Premium Quality",
      icon: "diamond",
      text: "We utilize industry-leading equipment and proprietary color grading to deliver a magazine-worthy aesthetic.",
    },
    {
      title: "Professional Team",
      icon: "groups",
      text: "Our cohesive unit operates silently, ensuring your moments remain uninterrupted while we capture the magic.",
    },
    {
      title: "Emotional Storytelling",
      icon: "history_edu",
      text: "We don't just pose; we direct. We find the narrative rhythm of your relationship and amplify it on screen.",
    },
  ];

  return (
    <section className="section bg-[#0a0a0a] border-y border-white/5">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl text-white mb-16"
          >
            The Studio <br />
            <span className="text-primary italic">Difference</span>
          </motion.h2>

          <div className="space-y-12">
            {points.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="flex gap-8"
              >
                <span className="material-symbols-outlined text-primary text-3xl">
                  {point.icon}
                </span>
                <div>
                  <h4 className="label-caps text-white mb-3 tracking-[0.2em]">
                    {point.title}
                  </h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed max-w-md">
                    {point.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="relative h-[700px] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 group"
        >
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEPWaee4ffvnxB0s2XEaVEiznFUG-Uv87_GPxqPBleJs_q6_ZIfoiWDrct6s9xHo6a2cQPJC5TFTixsgzQDiCkhkysPLdvl3GbstOHXckrN9MNU1DILfyGFX97gmDLa8CsaukbNQEDGswzTsHSm8tAU8YVRnNgi0CkF1CCFrtEtJuViALxtkIeNNBboH5ORKmOUx-f_TdlPth_0nAfQRoHu4_anKNbCnQQ-H9gOYh87cYTpbCO6cKoaPcLp-23JNB60v5JdKtfuKg"
            alt="Studio Equipment"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 border border-white/10 m-8" />
        </motion.div>
      </div>
    </section>
  );
}
