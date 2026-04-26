"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

type Category = "All" | "Wedding" | "Birthday" | "Corporate";

const filters: Category[] = ["All", "Wedding", "Birthday", "Corporate"];

const galleryItems = [
  {
    title: "Royal Stage Reveal",
    category: "Wedding" as Category,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB6rWjRXILhKgRs06lJlwA-6AYfGxL7t8R3HQ2IEw1TUv2IU_kTVDKN7yUc8HB85eX7J2wPNm2o4WvQVIXUx3kM8Af3WSoklmY9Y5azrOJi4jyNLHGHzImj8jF3i9nQDrEAJDFdtOAyUznlOhIDDcip_OX-0DSHJQ0Ro3_vZV487a_C4v7N3MajZBiMWRRd3fQlDmbC497ycnI05HEsEX6fA-PKBP9aVa79SOeshcovvMaMFbFQDz-ccj9ynOUR_8KUZrcGTpBz06E",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Birthday Stage Drama",
    category: "Birthday" as Category,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBEPWaee4ffvnxB0s2XEaVEiznFUG-Uv87_GPxqPBleJs_q6_ZIfoiWDrct6s9xHo6a2cQPJC5TFTixsgzQDiCkhkysPLdvl3GbstOHXckrN9MNU1DILfyGFX97gmDLa8CsaukbNQEDGswzTsHSm8tAU8YVRnNgi0CkF1CCFrtEtJuViALxtkIeNNBboH5ORKmOUx-f_TdlPth_0nAfQRoHu4_anKNbCnQQ-H9gOYh87cYTpbCO6cKoaPcLp-23JNB60v5JdKtfuKg",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Executive Product Launch",
    category: "Corporate" as Category,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCYs09Lq5ooN0F7U8sdyVPauNDOx4hh2MBiMS4Tgz5aPKzFl2QkqK_mx-ez9JL2zdVDfcYKhwzHjcgdiix4wczEPqEUwzrcFS65eYreBEWJQ5i8uBRhvaFKGl6-E_3WNWEquz6ivbmKIuoT7l9GfgLb2Ipvsd4u7ZMOODQuWo4xFfYvM6V-ZC5WxMqhAF0a1JYnzzQc14EP3dOjEwCbc0lrpgslnNyva6kzHFT78UbB_xmG0yi1fngMgaMGhfjaVQ0Hb8Ef8FCRQSQ",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    title: "Engagement Nightscape",
    category: "Wedding" as Category,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAaZ55SXW8o1XbGBVeF3C8PzjSjfVEUsZ-kc-c05rMAPf8EuXM7LzfmlTZKvn1fkuXBJA--aauL7txODOmQrPEROjeYXkhhQaLOWH-_MAOv0smyzlwOi59opzdrKLgVWU1enqlWseHKFIEk4DAVc0veKwV7aEVWhmKYygvO7kVuG8vcWXI4Je0tQcxYsANL_JIJwlq9pMyQwLd1sryskvKjpK4vnl3rcX5-C76fMUnhfSuuFaPwn8hkBt_OM_CoIPvfLIZUlo-plTc",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Brand Anniversary Gala",
    category: "Corporate" as Category,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAKcKpNWQlp4KrwkZxcuXOXQBYqQWt2xUE39xjLOSSjPhXHQFYraYtccCQXBOoNfDE2gfdWdIIyQGSHeWSK-y6K4awt1GhEexZ2TF2_i1xNfA6eNVKCFTAYmCE8HA7GZtsI_Zx5G5cS_Sim3TvT5zTFFj5GaYLuRnSxm0sFV4Y2wCSy6z4wzx7Qndm_Jj6XEM2hqJunX_ft56XJDETtUGlS4ZXmcm77Rf05i8JL5cf9YLxzt3kfAQkd4us_qoRC9toc1yhUT-AuBho",
    className: "md:col-span-2 md:row-span-1",
  },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<Category>("All");

  const visibleItems = useMemo(() => {
    if (activeFilter === "All") {
      return galleryItems;
    }

    return galleryItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="gallery" className="section-space bg-site-bg">
      <div className="site-shell">
        <motion.span
          className="section-kicker"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Portfolio Gallery
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Signature Event Highlights
        </motion.h2>

        <div className="mt-8 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                activeFilter === filter
                  ? "border-[#f0bc5b] bg-[#2a1f12] text-[#f0bc5b]"
                  : "border-[#594226] text-[#e4d4bc] hover:border-[#d8a347]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-8 grid auto-rows-[180px] grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[160px]">
          {visibleItems.map((item, index) => (
            <motion.article
              key={`${item.title}-${activeFilter}`}
              className={`group relative overflow-hidden rounded-2xl border border-[color:var(--site-border)] ${item.className}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              viewport={{ once: true }}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0805eb] via-[#0c090466] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#dbbb86]">{item.category}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">{item.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
