"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
}

/**
 * Shared heading block used at the top of every major section:
 * eyebrow label + title (with an optional gradient-highlighted word) + description.
 */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex flex-col ${alignment} mx-auto mb-14 max-w-2xl gap-4`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-base text-muted sm:text-lg">{description}</p>
      )}
    </motion.div>
  );
}
