"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { features } from "@/data/features";

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="What's Inside"
          title="Built for every kind of"
          highlight="player"
          description="From cinematic shaders to competitive PvP setups — everything is organized and ready to grab."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="glass-card group relative overflow-hidden p-8 transition-shadow duration-300 hover:shadow-glow"
            >
              {/* Corner glow accent on hover */}
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/0 blur-2xl transition-all duration-500 group-hover:bg-primary/20" />

              <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:ring-primary/40">
                <feature.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-light" />
              </div>

              <h3 className="relative mb-2 font-heading text-xl font-semibold">
                {feature.title}
              </h3>
              <p className="relative text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
