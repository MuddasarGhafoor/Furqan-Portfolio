"use client";

import { motion } from "motion/react";
import { easeInOut, viewport } from "@/components/motion/core";
import { cn } from "@/lib/utils";

/*
 * A wipe: the content is uncovered from one edge, while it settles from a slight zoom.
 * The PowerPoint "Wipe" transition, for images and panels.
 */

const hidden = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
} as const;

type ClipRevealProps = {
  children: React.ReactNode;
  className?: string;
  /** The direction the reveal travels. */
  direction?: keyof typeof hidden;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  /** Starting zoom of the content inside the wipe. */
  zoom?: number;
};

export function ClipReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 1.3,
  immediate = false,
  zoom = 1.12,
}: ClipRevealProps) {
  const transition = { duration, delay, ease: easeInOut };
  const trigger = immediate ? { animate: "show" } : { whileInView: "show", viewport };

  return (
    <motion.div
      className={cn("overflow-hidden", className)}
      initial="hidden"
      {...trigger}
      variants={{
        hidden: { clipPath: hidden[direction] },
        show: { clipPath: "inset(0% 0% 0% 0%)", transition },
      }}
    >
      <motion.div
        className="size-full"
        variants={{ hidden: { scale: zoom }, show: { scale: 1, transition: { ...transition, duration: duration + 0.4 } } }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
