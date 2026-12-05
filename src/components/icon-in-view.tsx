"use client";

import { useEffect, useRef, useState } from "react";
import { useIsClothCopy } from "@/components/cloth/cloth-card";
import { cn } from "@/lib/utils";

/** Marks an icon as seen the first time it scrolls into view, which starts its draw-in (CSS). */
export function IconInView({
  children,
  motion,
  draw,
  delay,
  className,
}: {
  children: React.ReactNode;
  motion: string;
  draw: boolean;
  delay: number;
  className?: string;
}) {
  const copy = useIsClothCopy();
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (copy || !draw || !el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [copy, draw]);

  return (
    <span
      ref={ref}
      className={cn("icon-anim inline-grid shrink-0", className)}
      data-motion={motion}
      data-draw={draw ? "" : undefined}
      data-seen={seen ? "" : undefined}
      // Inside a cloth card's copies the icon is simply shown finished.
      data-static={copy ? "" : undefined}
      style={{ "--icon-delay": `${delay}s` } as React.CSSProperties}
    >
      {children}
    </span>
  );
}
