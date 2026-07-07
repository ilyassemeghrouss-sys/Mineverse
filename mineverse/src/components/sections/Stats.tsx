"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { stats } from "@/data/stats";

/**
 * Stats section.
 * IMPORTANT: values are pulled from src/data/stats.ts, which currently
 * contains PLACEHOLDER numbers (all 0) with TODO comments. Replace those
 * with real figures before publishing — do not fabricate statistics.
 */
export default function Stats() {
  return (
    <section className="relative border-y border-white/5 bg-surface/30 py-20">
      <div className="section-container">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="font-heading text-4xl font-extrabold text-gradient sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <span className="mt-2 text-sm font-medium uppercase tracking-wider text-muted">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
