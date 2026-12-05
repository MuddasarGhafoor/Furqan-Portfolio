"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A card with two faces that turns over in 3D: on hover with a mouse, when focused with the
 * keyboard, or with a tap on touch screens. Both faces stay in the page for screen readers.
 * The turning itself is CSS (`.flip-*` in globals.css).
 */
export function FlipCard({
  front,
  back,
  label,
  className,
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  /** Short name for the card, read out with its pressed state. */
  label: string;
  className?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={label}
      data-flipped={flipped ? "" : undefined}
      className={cn("flip-card group relative block rounded-2xl outline-offset-4", className)}
      onClick={(e) => {
        // Mouse users already see it turn on hover; taps and keys toggle it.
        if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return;
        setFlipped((f) => !f);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
    >
      <div className="flip-inner relative grid size-full">
        <div className="flip-face [grid-area:1/1]">{front}</div>
        <div className="flip-face flip-back [grid-area:1/1]">{back}</div>
      </div>
    </div>
  );
}
