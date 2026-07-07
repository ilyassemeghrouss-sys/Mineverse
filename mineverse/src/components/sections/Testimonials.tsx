"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

/**
 * Testimonials section.
 * IMPORTANT: All entries rendered here come from src/data/testimonials.ts,
 * which is explicitly marked as PLACEHOLDER content (fake names, fake
 * quotes) for layout purposes only. Replace with genuine testimonials
 * you've actually collected before publishing — do not present fabricated
 * reviews as if they were real.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Community"
          title="What players are"
          highlight="saying"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.handle}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card flex flex-col gap-4 p-7"
            >
              <div className="flex gap-1 text-primary">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              {/* PLACEHOLDER quote — see src/data/testimonials.ts */}
              <p className="flex-1 text-sm leading-relaxed text-white/90">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-2">
                {/* Placeholder avatar: initial-letter badge instead of a
                    real photo. Swap for a real <Image> avatar if/when
                    you have permission to use one. */}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-accent/20 font-heading text-sm font-semibold text-white ring-1 ring-white/10">
                  {t.avatarSeed}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">{t.handle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
