"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const works = [
  {
    id: 1,
    title: "The Ethereal Bride",
    category: "Weddings",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6rWjRXILhKgRs06lJlwA-6AYfGxL7t8R3HQ2IEw1TUv2IU_kTVDKN7yUc8HB85eX7J2wPNm2o4WvQVIXUx3kM8Af3WSoklmY9Y5azrOJi4jyNLHGHzImj8jF3i9nQDrEAJDFdtOAyUznlOhIDDcip_OX-0DSHJQ0Ro3_vZV487a_C4v7N3MajZBiMWRRd3fQlDmbC497ycnI05HEsEX6fA-PKBP9aVa79SOeshcovvMaMFbFQDz-ccj9ynOUR_8KUZrcGTpBz06E",
    colSpan: "md:col-span-8",
    rowSpan: "h-[500px]",
  },
  {
    id: 2,
    title: "Forest Whispers",
    category: "Pre-Wedding",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaZ55SXW8o1XbGBVeF3C8PzjSjfVEUsZ-kc-c05rMAPf8EuXM7LzfmlTZKvn1fkuXBJA--aauL7txODOmQrPEROjeYXkhhQaLOWH-_MAOv0smyzlwOi59opzdrKLgVWU1enqlWseHKFIEk4DAVc0veKwV7aEVWhmKYygvO7kVuG8vcWXI4Je0tQcxYsANL_JIJwlq9pMyQwLd1sryskvKjpK4vnl3rcX5-C76fMUnhfSuuFaPwn8hkBt_OM_CoIPvfLIZUlo-plTc",
    colSpan: "md:col-span-4",
    rowSpan: "h-[500px]",
  },
  {
    id: 3,
    title: "A Symphony of Light",
    category: "Cinematic Films",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYs09Lq5ooN0F7U8sdyVPauNDOx4hh2MBiMS4Tgz5aPKzFl2QkqK_mx-ez9JL2zdVDfcYKhwzHjcgdiix4wczEPqEUwzrcFS65eYreBEWJQ5i8uBRhvaFKGl6-E_3WNWEquz6ivbmKIuoT7l9GfgLb2Ipvsd4u7ZMOODQuWo4xFfYvM6V-ZC5WxMqhAF0a1JYnzzQc14EP3dOjEwCbc0lrpgslnNyva6kzHFT78UbB_xmG0yi1fngMgaMGhfjaVQ0Hb8Ef8FCRQSQ",
    colSpan: "md:col-span-12",
    rowSpan: "h-[600px]",
    isVideo: true,
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="section bg-[#0a0a0a]">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="label-caps text-primary mb-4 block"
            >
              Curated Stories
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl text-white"
            >
              Selected Works
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="label-caps text-primary border-b border-primary pb-2 hover:text-white transition-colors"
          >
            Explore Full Gallery
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {works.map((work) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`${work.colSpan} ${work.rowSpan} group relative overflow-hidden cursor-pointer bg-black`}
            >
              <Image
                src={work.src}
                alt={work.title}
                fill
                className="object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="absolute inset-0 border border-white/5 pointer-events-none z-10" />

              <div className="absolute bottom-12 left-12 right-12 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                <span className="label-caps text-primary mb-3 block">{work.category}</span>
                <h3 className="text-3xl text-white">{work.title}</h3>
              </div>

              {work.isVideo && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border border-primary flex items-center justify-center bg-black/40 backdrop-blur-md group-hover:bg-primary transition-colors duration-500">
                    <span className="material-symbols-outlined text-primary group-hover:text-black text-4xl ml-2">
                      play_arrow
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
