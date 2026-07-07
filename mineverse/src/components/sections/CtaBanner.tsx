"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Particles from "@/components/ui/Particles";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="glass-card relative overflow-hidden px-8 py-16 text-center sm:px-16"
        >
          <div className="absolute inset-0 bg-radial-glow" />
          <Particles count={16} />

          <div className="relative">
            <h2 className="font-heading text-3xl font-bold sm:text-4xl lg:text-5xl">
              Your next world is one click{" "}
              <span className="text-gradient">away</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
              Join the community and start exploring exclusive maps, shaders,
              texture packs, and more today.
            </p>
            <div className="mt-8 flex justify-center">
              <Button size="lg">Get Instant Access</Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
