"use client";

import { Children, useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

/*
 * A deck of slides: each card pins near the top of the screen and the next one slides up over
 * it, while the cards underneath shrink back a little. On phones the cards simply stack, so a
 * tall card is never trapped behind the next one.
 */

const desktopQuery = "(min-width: 768px)";

function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(desktopQuery);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(desktopQuery).matches,
    () => false,
  );
}

export function StackedCards({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const cards = Children.toArray(children);

  return (
    <div ref={ref} className={cn("flex flex-col gap-8 md:gap-0", className)}>
      {cards.map((card, i) => (
        <StackCard key={i} index={i} total={cards.length} progress={scrollYProgress} desktop={desktop}>
          {card}
        </StackCard>
      ))}
    </div>
  );
}

type StackCardProps = {
  children: React.ReactNode;
  index: number;
  total: number;
  progress: MotionValue<number>;
  desktop: boolean;
};

function StackCard({ children, index, total, progress, desktop }: StackCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isLast = index === total - 1;
  // Cards further down the deck shrink less, so the stack reads as layered.
  const endScale = desktop ? 1 - (total - 1 - index) * 0.05 : 1;
  const scale = useTransform(progress, [index / total, 1], [1, endScale]);
  const dim = useTransform(progress, [index / total, 1], [1, desktop && !isLast ? 0.55 : 1]);
  // Each card tips up from the table as it arrives.
  const { scrollYProgress: arrival } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const rotateX = useTransform(arrival, [0, 1], [16, 0]);
  const y = useTransform(arrival, [0, 1], [80, 0]);

  return (
    <div
      ref={ref}
      className={cn("md:sticky", !isLast && "md:h-[88vh]")}
      style={{ top: `calc(6.5rem + ${index * 28}px)` }}
    >
      <motion.div
        className="origin-top will-change-transform"
        style={{ scale, rotateX, y, transformPerspective: 1600 }}
      >
        <motion.div style={{ opacity: dim }}>{children}</motion.div>
      </motion.div>
    </div>
  );
}
