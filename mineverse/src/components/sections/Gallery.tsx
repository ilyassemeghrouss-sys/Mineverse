"use client";

import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { galleryItems } from "@/data/gallery";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Showcase"
          title="Worlds worth"
          highlight="exploring"
          description="A glimpse of the landscapes, shaders, and builds waiting inside the library."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3"
        >
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className={`group relative aspect-[4/3] overflow-hidden rounded-xl2 border border-white/10 ${
                idx === 0 ? "col-span-2 aspect-[8/5] lg:col-span-1 lg:aspect-[4/3]" : ""
              }`}
            >
              {/* NOTE: gradient placeholder — swap for a real <Image> of
                  actual gameplay/screenshot content in production. */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} bg-surface transition-transform duration-700 group-hover:scale-110`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />

              {/* Blocky decorative shapes for Minecraft texture feel */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute bottom-4 left-4 h-8 w-8 bg-white/20" />
                <div className="absolute bottom-4 left-14 h-12 w-8 bg-white/10" />
                <div className="absolute right-6 top-6 h-6 w-6 bg-white/10" />
              </div>

              <div className="absolute inset-0 flex items-end justify-between p-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
