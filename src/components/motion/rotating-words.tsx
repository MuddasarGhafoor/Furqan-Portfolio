"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { easeInOut, easeOut } from "@/components/motion/core";
import { cn } from "@/lib/utils";

/*
 * A line of a headline that keeps changing: each phrase rolls up letter by letter and the next
 * one rolls in under it. Decorative: put the full static sentence in the heading for screen
 * readers and mark this aria-hidden.
 */

type RotatingWordsProps = {
  words: string[];
  className?: string;
  /** Milliseconds each phrase stays on screen. */
  interval?: number;
  /** Seconds before the first phrase builds in. */
  delay?: number;
};

export function RotatingWords({ words, className, interval = 2600, delay = 0 }: RotatingWordsProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [cycled, setCycled] = useState(false);

  useEffect(() => {
    if (reduce || words.length < 2) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        setCycled(true);
        setIndex((i) => (i + 1) % words.length);
      }, interval);
    }, delay * 1000 + 600);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [reduce, words.length, interval, delay]);

  const word = words[index];
  const phrase: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.025, delayChildren: cycled ? 0 : delay } },
    exit: { transition: { staggerChildren: 0.015 } },
  };
  const letter: Variants = {
    hidden: { y: "115%", opacity: 0 },
    show: { y: "0%", opacity: 1, transition: { duration: 0.9, ease: easeOut } },
    exit: { y: "-115%", opacity: 0, transition: { duration: 0.55, ease: easeInOut } },
  };

  return (
    <span className={cn("relative block overflow-hidden pb-[0.14em] -mb-[0.14em]", className)}>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={word}
          className="block whitespace-nowrap"
          variants={phrase}
          initial="hidden"
          animate="show"
          exit="exit"
        >
          {Array.from(word).map((char, i) => (
            <motion.span key={i} className="inline-block whitespace-pre" variants={letter}>
              {char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
