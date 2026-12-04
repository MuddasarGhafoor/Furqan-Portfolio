"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { easeOut, viewport } from "@/components/motion/core";
import { cn } from "@/lib/utils";

/*
 * A vertical timeline. The rail fills with the brand color as the visitor scrolls through it,
 * and each entry's dot pops in when it arrives. Pass the rail's horizontal position as classes
 * (e.g. "left-2 md:left-[15rem]") and use the same position for the dots.
 */

export function TimelineRail({ children, className, railClassName }: { children: React.ReactNode; className?: string; railClassName: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.55"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div className={cn("absolute top-2 bottom-0 w-px bg-border", railClassName)} aria-hidden="true" />
      <motion.div
        className={cn("absolute top-2 bottom-0 w-px origin-top bg-brand", railClassName)}
        style={{ scaleY }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

export function TimelineDot({ className }: { className?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      className={cn("absolute top-1.5 grid size-4 -translate-x-1/2 place-items-center rounded-full border-2 border-brand bg-background", className)}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={viewport}
      transition={{ duration: 0.6, ease: easeOut, delay: 0.15 }}
    >
      <span className="size-1.5 rounded-full bg-brand" />
    </motion.span>
  );
}
