"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

/**
 * Plays a drawn project preview while it's on screen and pauses it when it scrolls away.
 * The animations themselves are CSS (`.pv*` in globals.css), switched on by `data-play`.
 */
export function PreviewPlayer({
  children,
  label,
  className,
  style,
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  return (
    <div ref={ref} role="img" aria-label={label} data-play={inView ? "on" : "off"} className={className} style={style}>
      {children}
    </div>
  );
}
