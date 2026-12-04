"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/*
 * A row of slides that pins to the screen and moves sideways while the visitor keeps scrolling
 * down, like clicking through a deck. It spans the full window width, starting in line with the
 * page content. A bar underneath shows how far through the deck you are.
 */

export function HorizontalScroll({ children, className }: { children: React.ReactNode; className?: string }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  // How far the track must travel: its full width minus the window it is seen through.
  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const measure = () => setDistance(Math.max(0, node.scrollWidth - node.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });

  return (
    <div
      ref={section}
      className={cn("relative left-1/2 w-screen -translate-x-1/2", className)}
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <motion.div
          ref={track}
          style={{ x }}
          // The side padding lines the first slide up with the page's content column.
          className="flex gap-5 px-5 sm:gap-6 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
        >
          {children}
        </motion.div>
        <div className="mx-5 mt-10 h-px bg-border sm:mx-8 lg:mx-[max(2rem,calc((100vw-72rem)/2+2rem))]" aria-hidden="true">
          <motion.div className="h-px origin-left bg-foreground" style={{ scaleX: bar }} />
        </div>
      </div>
    </div>
  );
}
