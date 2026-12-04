"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type UseScrollOptions } from "motion/react";

/*
 * Scroll-linked movement: the element drifts at its own speed while the page scrolls,
 * which gives depth (like layers in a film shot). Values map from the start of the range
 * to the end of it.
 */

const ranges: Record<string, NonNullable<UseScrollOptions["offset"]>> = {
  /** From the moment it enters the bottom of the screen until it leaves the top. */
  through: ["start end", "end start"],
  /** From when its top reaches the top of the screen until it has scrolled away. */
  exit: ["start start", "end start"],
  /** While it rises from the bottom of the screen to the middle. */
  enter: ["start end", "center center"],
};

type ParallaxProps = {
  children?: React.ReactNode;
  className?: string;
  range?: keyof typeof ranges;
  /** Vertical offset in px at the start and end of the range. */
  y?: [number, number];
  x?: [number, number];
  scale?: [number, number];
  opacity?: [number, number];
  rotate?: [number, number];
};

export function Parallax({ children, className, range = "through", y, x, scale, opacity, rotate }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ranges[range] });
  const style = {
    y: useTransform(scrollYProgress, [0, 1], y ?? [0, 0]),
    x: useTransform(scrollYProgress, [0, 1], x ?? [0, 0]),
    scale: useTransform(scrollYProgress, [0, 1], scale ?? [1, 1]),
    opacity: useTransform(scrollYProgress, [0, 1], opacity ?? [1, 1]),
    rotate: useTransform(scrollYProgress, [0, 1], rotate ?? [0, 0]),
  };

  return (
    <motion.div ref={ref} className={className} style={style}>
      {children}
    </motion.div>
  );
}
