"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  {
    title: "Wedding Events",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB6rWjRXILhKgRs06lJlwA-6AYfGxL7t8R3HQ2IEw1TUv2IU_kTVDKN7yUc8HB85eX7J2wPNm2o4WvQVIXUx3kM8Af3WSoklmY9Y5azrOJi4jyNLHGHzImj8jF3i9nQDrEAJDFdtOAyUznlOhIDDcip_OX-0DSHJQ0Ro3_vZV487a_C4v7N3MajZBiMWRRd3fQlDmbC497ycnI05HEsEX6fA-PKBP9aVa79SOeshcovvMaMFbFQDz-ccj9ynOUR_8KUZrcGTpBz06E",
    desc: "Grand wedding concepts, themed decor, hospitality, and timeline orchestration.",
  },
  {
    title: "Birthday Celebrations",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBEPWaee4ffvnxB0s2XEaVEiznFUG-Uv87_GPxqPBleJs_q6_ZIfoiWDrct6s9xHo6a2cQPJC5TFTixsgzQDiCkhkysPLdvl3GbstOHXckrN9MNU1DILfyGFX97gmDLa8CsaukbNQEDGswzTsHSm8tAU8YVRnNgi0CkF1CCFrtEtJuViALxtkIeNNBboH5ORKmOUx-f_TdlPth_0nAfQRoHu4_anKNbCnQQ-H9gOYh87cYTpbCO6cKoaPcLp-23JNB60v5JdKtfuKg",
    desc: "Stylish birthday events with live entertainment, custom staging, and guest engagement.",
  },
  {
    title: "Corporate Events",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCYs09Lq5ooN0F7U8sdyVPauNDOx4hh2MBiMS4Tgz5aPKzFl2QkqK_mx-ez9JL2zdVDfcYKhwzHjcgdiix4wczEPqEUwzrcFS65eYreBEWJQ5i8uBRhvaFKGl6-E_3WNWEquz6ivbmKIuoT7l9GfgLb2Ipvsd4u7ZMOODQuWo4xFfYvM6V-ZC5WxMqhAF0a1JYnzzQc14EP3dOjEwCbc0lrpgslnNyva6kzHFT78UbB_xmG0yi1fngMgaMGhfjaVQ0Hb8Ef8FCRQSQ",
    desc: "Product launches, annual meets, and conference management built for business outcomes.",
  },
  {
    title: "Engagement and Pre-wedding",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAaZ55SXW8o1XbGBVeF3C8PzjSjfVEUsZ-kc-c05rMAPf8EuXM7LzfmlTZKvn1fkuXBJA--aauL7txODOmQrPEROjeYXkhhQaLOWH-_MAOv0smyzlwOi59opzdrKLgVWU1enqlWseHKFIEk4DAVc0veKwV7aEVWhmKYygvO7kVuG8vcWXI4Je0tQcxYsANL_JIJwlq9pMyQwLd1sryskvKjpK4vnl3rcX5-C76fMUnhfSuuFaPwn8hkBt_OM_CoIPvfLIZUlo-plTc",
    desc: "Dreamy proposals, intimate ceremonies, and pre-wedding experiences with storytelling flair.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-space bg-site-bg">
      <div className="site-shell">
        <div className="mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-kicker"
          >
            Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Event Management Crafted for Impact
          </motion.h2>
          <p className="section-copy">
            Every celebration gets a strategy-first approach, a visual identity, and on-ground precision from
            kickoff to closing moment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative h-[360px] overflow-hidden rounded-3xl border border-[color:var(--site-border)]"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0804f2] via-[#0c090580] to-[#0c090520] transition-colors duration-500 group-hover:from-[#080603f7]" />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-2xl font-semibold leading-tight text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#f2e4ce]">{service.desc}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center text-xs font-semibold uppercase tracking-[0.2em] text-[#f0bc5b] transition-colors hover:text-[#ffd58f]"
                >
                  Explore
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
