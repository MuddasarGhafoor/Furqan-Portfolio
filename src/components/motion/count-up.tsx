"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { useIsClothCopy } from "@/components/cloth/cloth-card";
import { easeOut } from "@/components/motion/core";

/*
 * Counts a stat up from zero when it scrolls into view: "40+", "$48,290", "−38%", "4.6/5",
 * "<80ms" all work. The number is pulled out of the text; whatever is around it stays put.
 * The real value is always in the HTML for screen readers, search engines and no-JS visitors.
 */

const pattern = /^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/;

export function CountUp({ value, duration = 1.1, className }: { value: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  // Inside a cloth card's copies the number simply shows its final value.
  const reduce = useReducedMotion();
  const copy = useIsClothCopy();
  const still = reduce || copy;
  const match = value.match(pattern);

  const format = (n: number) => {
    if (!match) return value;
    const [, prefix, digits, suffix] = match;
    const decimals = digits.split(".")[1]?.length ?? 0;
    const text = n.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: digits.includes(","),
    });
    return `${prefix}${text}${suffix}`;
  };

  // Before the first paint, swap the final value for zero so the count has somewhere to start.
  useLayoutEffect(() => {
    if (!match || still || !ref.current) return;
    ref.current.textContent = format(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!match || still || !inView || !ref.current) return;
    const target = Number(match[2].replace(/,/g, ""));
    const node = ref.current;
    const controls = animate(0, target, {
      duration,
      ease: easeOut,
      onUpdate: (n) => (node.textContent = format(n)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, still]);

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
    </span>
  );
}
