"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Photography",
    icon: "photo_camera",
    desc: "Candid, editorial, and documentary styles woven together to capture the authentic essence of your day.",
  },
  {
    title: "Cinematography",
    icon: "movie",
    desc: "High-end cinematic wedding films that tell your story with professional color grading and score.",
  },
  {
    title: "Pre-Wedding",
    icon: "favorite",
    desc: "Stylized conceptual shoots in exotic locations to celebrate your journey before the aisle.",
  },
  {
    title: "Luxury Albums",
    icon: "auto_stories",
    desc: "Hand-crafted, fine-art flush mount albums printed on archival paper to last generations.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section bg-[#131313]">
      <div className="container">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="label-caps text-primary mb-6 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl text-white"
          >
            The Art of Documentation
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-[1px] bg-primary mx-auto mt-12"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#0a0a0a] p-12 hover:bg-[#111] transition-colors duration-500 flex flex-col h-full"
            >
              <span className="material-symbols-outlined text-primary text-4xl mb-8">
                {service.icon}
              </span>
              <h3 className="text-2xl text-white mb-6 font-serif uppercase tracking-widest">
                {service.title}
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed flex-grow">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
