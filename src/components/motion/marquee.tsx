"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { cn } from "@/lib/utils";

/*
 * An endless ribbon of content. It drifts on its own, speeds up while the page is being
 * scrolled and turns around when the visitor scrolls back up. Hovering pauses it.
 */

const COPIES = 4;

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

type MarqueeProps = {
  children: React.ReactNode;
  className?: string;
  /** Percent of one copy per second. Negative moves left. */
  speed?: number;
  /** Gap between copies, as a Tailwind class (e.g. "gap-10 pr-10"). */
  itemClassName?: string;
  pauseOnHover?: boolean;
};

export function Marquee({ children, className, speed = -2.5, itemClassName = "gap-12 pr-12", pauseOnHover = true }: MarqueeProps) {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const direction = useRef(1);
  const paused = useRef(false);
  const x = useTransform(base, (v) => `${wrap(-100 / COPIES, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || paused.current) return;
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    const step = (speed / COPIES) * (delta / 1000) * direction.current * (1 + Math.abs(b));
    base.set(base.get() + step);
  });

  return (
    <div
      className={cn("overflow-hidden", className)}
      onPointerEnter={() => pauseOnHover && (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {Array.from({ length: COPIES }, (_, i) => (
          <div key={i} className={cn("flex shrink-0 items-center", itemClassName)} aria-hidden={i > 0 || undefined}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
