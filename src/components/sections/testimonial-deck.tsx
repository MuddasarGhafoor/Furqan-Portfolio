"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Hand } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Testimonial } from "@/content/testimonials";

/** Each card's resting angle, so the pile looks put down by hand. */
const tilts = [-2.5, 3, -1.5, 2];

/**
 * Testimonials as a pile of paper cards. Throw the top one aside (drag it, or use the buttons)
 * and it spins away in 3D, then slides back in at the bottom of the pile.
 */
export function TestimonialDeck({ items }: { items: Testimonial[] }) {
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  const [fling, setFling] = useState<-1 | 0 | 1>(0);

  const next = (direction: -1 | 1 = 1) => {
    if (!fling) setFling(direction);
  };
  const previous = () => {
    if (!fling) setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  };
  const current = items[order[0]];

  return (
    <div>
      <div className="grid [perspective:1400px]">
        {items.map((t, i) => {
          const place = order.indexOf(i);
          const top = place === 0;
          const thrown = top && fling !== 0;
          return (
            <motion.figure
              key={t.name}
              aria-hidden={!top}
              inert={!top}
              drag={top && !fling ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.6}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 600) next(info.offset.x > 0 ? 1 : -1);
              }}
              initial={false}
              animate={
                thrown
                  ? { x: fling * 560, y: -30, rotate: fling * 16, rotateY: fling * 40, opacity: 0, scale: 1 }
                  : {
                      x: 0,
                      y: place * 14,
                      rotate: tilts[i % tilts.length] * (top ? 0.4 : 1),
                      rotateY: 0,
                      scale: 1 - place * 0.045,
                      opacity: place > 2 ? 0 : 1,
                    }
              }
              transition={thrown ? { duration: 0.34, ease: [0.4, 0, 0.7, 0.3] } : { type: "spring", stiffness: 420, damping: 32 }}
              onAnimationComplete={() => {
                if (thrown) {
                  setOrder((o) => [...o.slice(1), o[0]]);
                  setFling(0);
                }
              }}
              whileDrag={{ scale: 1.02, rotate: 0 }}
              style={{ zIndex: items.length - place, gridArea: "1 / 1" }}
              className={`stitch flex flex-col rounded-2xl border bg-card p-7 sm:p-10 ${top ? "cursor-grab active:cursor-grabbing" : ""}`}
            >
              <blockquote className="font-display text-xl leading-snug font-medium tracking-tight text-balance sm:text-2xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-brand-soft text-sm font-semibold text-brand">
                  {t.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-sm text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>

      <div className="mt-10 flex items-center gap-2">
        <Button type="button" variant="outline" size="icon-lg" aria-label="Previous testimonial" onClick={previous}>
          <ArrowLeft />
        </Button>
        <Button type="button" variant="outline" size="icon-lg" aria-label="Next testimonial" onClick={() => next(1)}>
          <ArrowRight />
        </Button>
        <p className="ml-3 flex items-center gap-2 text-sm text-muted-foreground">
          <Hand className="size-4" aria-hidden="true" />
          <span>
            Drag the card aside <span className="tabular-nums">· {order[0] + 1} of {items.length}</span>
          </span>
        </p>
        <p className="sr-only" aria-live="polite">
          {current.name}, {current.role}
        </p>
      </div>
    </div>
  );
}
