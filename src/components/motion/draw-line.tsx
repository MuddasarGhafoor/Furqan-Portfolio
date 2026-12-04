"use client";

import { motion } from "motion/react";
import { easeInOut, viewport } from "@/components/motion/core";
import { cn } from "@/lib/utils";

type DrawLineProps = {
  className?: string;
  /** "x" draws left to right, "y" draws top to bottom. */
  axis?: "x" | "y";
  delay?: number;
  duration?: number;
  immediate?: boolean;
};

/** A hairline that draws itself across (or down) when it comes into view. */
export function DrawLine({ className, axis = "x", delay = 0, duration = 1.4, immediate = false }: DrawLineProps) {
  const from = axis === "x" ? { scaleX: 0 } : { scaleY: 0 };
  const to = axis === "x" ? { scaleX: 1 } : { scaleY: 1 };
  return (
    <motion.div
      aria-hidden="true"
      className={cn(axis === "x" ? "h-px w-full origin-left" : "h-full w-px origin-top", "bg-border", className)}
      initial={from}
      {...(immediate ? { animate: to } : { whileInView: to, viewport })}
      transition={{ duration, delay, ease: easeInOut }}
    />
  );
}
