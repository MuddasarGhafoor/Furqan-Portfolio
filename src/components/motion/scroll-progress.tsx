"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

/** A thin brand-colored bar that fills as the visitor reads down the page. */
export function ScrollProgress({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className={cn("h-0.5 origin-left bg-brand", className)}
      style={{ scaleX }}
    />
  );
}
