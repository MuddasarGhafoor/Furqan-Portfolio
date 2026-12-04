"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from "lucide-react";
import { RevealText, easeOut } from "@/components/motion";
import { Button } from "@/components/ui/button";
import type { Testimonial } from "@/content/testimonials";
import { cn } from "@/lib/utils";

/*
 * Quotes as a slideshow: each one builds in word by word, holds, then slides away for the next.
 * The bars along the bottom fill up like a timer. Hovering, focusing or pressing pause stops it,
 * it only runs while on screen, and it never auto-advances for visitors who prefer reduced motion.
 */

const DURATION = 7000;

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const progress = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const playing = !paused && !hovered && !reduce && inView;

  function go(next: number, dir: number) {
    setDirection(dir);
    setIndex((next + items.length) % items.length);
    progress.set(0);
  }

  useAnimationFrame((_, delta) => {
    if (!playing) return;
    const value = progress.get() + delta / DURATION;
    if (value >= 1) go(index + 1, 1);
    else progress.set(value);
  });

  const t = items[index];

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription="carousel"
      aria-label="What clients say"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="rounded-3xl border bg-card p-7 sm:p-12 lg:p-16"
    >
      <div className="flex items-start justify-between">
        <Quote className="size-8 text-brand" aria-hidden="true" />
        <p className="font-mono text-sm text-muted-foreground" aria-hidden="true">
          <span className="text-foreground">{String(index + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")}
        </p>
      </div>

      <div className="mt-8 min-h-[22rem] sm:min-h-[15rem] lg:min-h-[16rem]" aria-live={playing ? "off" : "polite"}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.figure
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
            custom={direction}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.3 } }}
            exit={{ opacity: 0, x: -70 * direction, filter: "blur(8px)", transition: { duration: 0.45, ease: easeOut } }}
          >
            <RevealText
              as="blockquote"
              immediate
              stagger={0.025}
              className="text-2xl leading-snug font-medium tracking-[-0.02em] text-pretty sm:text-3xl lg:text-[2.35rem] lg:leading-[1.25]"
            >
              {t.quote}
            </RevealText>
            <motion.figcaption
              className="mt-10 flex items-center gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: easeOut }}
            >
              <span
                className="grid size-12 shrink-0 place-items-center rounded-full bg-muted text-sm font-semibold"
                aria-hidden="true"
              >
                {initials(t.name)}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{t.name}</span>
                <span className="block text-sm text-muted-foreground">{t.role}</span>
              </span>
            </motion.figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex flex-col gap-5 border-t pt-6 sm:flex-row sm:items-center sm:gap-8">
        <div className="flex flex-1 gap-2">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => go(i, i >= index ? 1 : -1)}
              aria-label={`Show quote ${i + 1} of ${items.length}`}
              aria-current={i === index ? "true" : undefined}
              className="group flex-1 py-3"
            >
              <span className="relative block h-1 overflow-hidden rounded-full bg-border transition-colors group-hover:bg-foreground/20">
                <motion.span
                  className="absolute inset-0 origin-left rounded-full bg-foreground"
                  style={{ scaleX: i === index ? (reduce ? 1 : progress) : i < index ? 1 : 0 }}
                />
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {!reduce && (
            <Button
              variant="outline"
              size="icon-lg"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play quotes" : "Pause quotes"}
            >
              {paused ? <Play /> : <Pause />}
            </Button>
          )}
          <Button variant="outline" size="icon-lg" onClick={() => go(index - 1, -1)} aria-label="Previous quote">
            <ArrowLeft />
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            onClick={() => go(index + 1, 1)}
            aria-label="Next quote"
            className={cn("transition-transform hover:translate-x-0.5")}
          >
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
