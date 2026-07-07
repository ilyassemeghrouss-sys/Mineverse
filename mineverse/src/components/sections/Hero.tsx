"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import Particles from "@/components/ui/Particles";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: background moves slower than scroll, content fades faster
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden bg-background"
    >
      {/* Parallax background layer: blocky Minecraft-style silhouette scene
          built from CSS/gradients so no external image asset is required. */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-40" />
        <div className="absolute inset-0 bg-radial-glow" />

        {/* Blocky terrain silhouette */}
        <div className="absolute inset-x-0 bottom-0 h-1/3">
          <div className="absolute bottom-0 left-[5%] h-24 w-16 bg-primary-dark/30" />
          <div className="absolute bottom-0 left-[5%] h-40 w-16 translate-x-16 bg-primary-dark/20" />
          <div className="absolute bottom-0 left-[22%] h-32 w-24 bg-secondary/20" />
          <div className="absolute bottom-0 left-[40%] h-20 w-20 bg-primary-dark/25" />
          <div className="absolute bottom-0 right-[30%] h-44 w-28 bg-secondary/15" />
          <div className="absolute bottom-0 right-[12%] h-28 w-20 bg-primary-dark/25" />
          <div className="absolute bottom-0 right-[2%] h-16 w-16 bg-secondary/20" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent" />
        </div>

        {/* Floating "sun" glow, accent colored */}
        <div className="absolute right-[15%] top-[15%] h-40 w-40 rounded-full bg-accent/20 blur-3xl animate-glowPulse" />

        <div className="absolute inset-0 bg-hero-gradient" />
      </motion.div>

      <Particles count={30} />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="section-container relative z-10 flex flex-col items-center pt-24 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Everything Minecraft in One Place
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl font-heading text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-7xl"
        >
          Unlock Exclusive{" "}
          <span className="text-gradient">Minecraft Resources</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-muted sm:text-xl"
        >
          Get access to exclusive maps, shaders, texture packs, skins, mods
          and more.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-10"
        >
          <Button size="lg">Get Instant Access</Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute -bottom-24 left-1/2 -translate-x-1/2"
        >
          <div className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-white/20 p-1.5">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-primary"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
