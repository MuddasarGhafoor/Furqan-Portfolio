"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/** A dashed vertical seam that sews itself down the page as you scroll past it. */
export function StitchRail({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const clipPath = useTransform(scrollYProgress, (v) => `inset(0 0 ${((1 - v) * 100).toFixed(2)}% 0)`);
  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute w-0.5", className)}>
      <div className="absolute inset-y-0 left-0 border-l border-dashed border-thread" />
      <motion.div className="absolute inset-y-0 left-0 border-l-2 border-dashed border-brand" style={{ clipPath }} />
    </div>
  );
}
