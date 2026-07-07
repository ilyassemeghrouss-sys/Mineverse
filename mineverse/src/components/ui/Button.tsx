"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { openLocker } from "@/lib/locker";

interface ButtonProps {
  children: React.ReactNode;
  size?: "md" | "lg";
  showIcon?: boolean;
  className?: string;
}

/**
 * Primary CTA button used throughout the site.
 * Always triggers openLocker() — never a direct link/href.
 */
export default function Button({
  children,
  size = "md",
  showIcon = true,
  className = "",
}: ButtonProps) {
  const sizeClasses =
    size === "lg" ? "px-10 py-5 text-lg" : "px-8 py-4 text-base";

  return (
    <motion.button
      type="button"
      onClick={() => openLocker()}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`btn-glow ${sizeClasses} ${className}`}
    >
      <span>{children}</span>
      {showIcon && (
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      )}
    </motion.button>
  );
}
