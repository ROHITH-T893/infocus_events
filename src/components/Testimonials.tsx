"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "InFocus turned our wedding into an experience that felt bigger than we imagined. Every sequence was managed flawlessly.",
    name: "Aadhira and Karthik",
    context: "Luxury Wedding, Coimbatore",
  },
  {
    quote:
      "Our annual corporate summit looked premium and ran exactly on schedule. Their planning and live coordination were exceptional.",
    name: "Raghav Menon",
    context: "Corporate Event, Chennai",
  },
  {
    quote:
      "From concept to celebration, the birthday event felt bespoke and energetic. Guests still talk about it weeks later.",
    name: "Priya S",
    context: "Birthday Celebration, Coimbatore",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, []);

  const current = testimonials[active];

  return (
    <section className="section-space bg-site-bg">
      <div className="site-shell">
        <div className="surface-card relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div className="absolute right-6 top-6 rounded-full bg-[#2b2114] p-2 text-[#f0bc5b]">
            <Quote size={20} />
          </div>

          <p className="section-kicker">Testimonials</p>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45 }}
              className="mt-5"
            >
              <p className="max-w-3xl text-xl leading-relaxed text-white md:text-3xl">“{current.quote}”</p>
              <p className="mt-7 text-lg font-semibold text-[#f0bc5b]">{current.name}</p>
              <p className="mt-1 text-sm text-site-muted">{current.context}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition-all ${
                  active === index ? "w-10 bg-[#f0bc5b]" : "w-3 bg-[#594226]"
                }`}
                aria-label={`Show testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
