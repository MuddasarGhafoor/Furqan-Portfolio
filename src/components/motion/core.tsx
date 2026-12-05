"use client";

import { MotionConfig, motion, type Variants } from "motion/react";

/*
 * Entrances built on Motion (motion.dev). Short and snappy on purpose: everything lands in about
 * half a second, and only transform and opacity move, so scrolling never waits on an animation.
 * They work from server components (each one only wraps the children you pass in), and respect
 * the visitor's "reduce motion" setting through MotionProvider.
 */

/** Quick start, firm landing. */
export const easeOut = [0.2, 0.9, 0.25, 1] as const;
/** Play once, as soon as a little of the element is on screen. */
export const viewport = { once: true, margin: "0px 0px -8% 0px" } as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  /** Starting offset in px (positive y = from below, positive x = from the right). */
  y?: number;
  x?: number;
  /** Animate on first render instead of when scrolled into view (for content above the fold). */
  immediate?: boolean;
};

/** Fades and lifts its content in. */
export function FadeIn({ children, className, delay = 0, duration = 0.5, y = 18, x = 0, immediate = false }: FadeInProps) {
  const target = { opacity: 1, y: 0, x: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      {...(immediate ? { animate: target } : { whileInView: target, viewport })}
      transition={{ duration, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

export type StaggerVariant = "rise" | "flip" | "scale" | "left" | "right";

const show = { opacity: 1, y: 0, x: 0, scale: 1, rotateX: 0, transition: { duration: 0.5, ease: easeOut } };

const itemVariants: Record<StaggerVariant, Variants> = {
  rise: { hidden: { opacity: 0, y: 20 }, show },
  // Tips up toward the viewer, like a card turned over on a table.
  flip: { hidden: { opacity: 0, y: 26, rotateX: 22, transformPerspective: 900 }, show },
  scale: { hidden: { opacity: 0, scale: 0.94 }, show },
  left: { hidden: { opacity: 0, x: -24 }, show },
  right: { hidden: { opacity: 0, x: 24 }, show },
};

const containers = {
  div: motion.div,
  ol: motion.ol,
  ul: motion.ul,
  dl: motion.dl,
};

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  as?: keyof typeof containers;
  /** Seconds between children. */
  stagger?: number;
  delay?: number;
  immediate?: boolean;
};

/** Plays its <StaggerItem> children one after another. */
export function Stagger({ children, className, as = "div", stagger = 0.05, delay = 0, immediate = false }: StaggerProps) {
  const Component = containers[as] as typeof motion.div;
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  return (
    <Component
      className={className}
      variants={variants}
      initial="hidden"
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport })}
    >
      {children}
    </Component>
  );
}

const items = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  span: motion.span,
  // For description lists, where the term and value must stay direct children of their row.
  dt: motion.dt,
  dd: motion.dd,
};

type StaggerItemProps = {
  children: React.ReactNode;
  className?: string;
  as?: keyof typeof items;
  variant?: StaggerVariant;
};

export function StaggerItem({ children, className, as = "div", variant = "rise" }: StaggerItemProps) {
  const Component = items[as] as typeof motion.div;
  return (
    <Component
      className={className}
      variants={itemVariants[variant]}
      style={variant === "flip" ? { transformOrigin: "50% 100%" } : undefined}
    >
      {children}
    </Component>
  );
}

const line: Variants = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 0.55, ease: easeOut } },
};

/**
 * A headline whose lines slide up out of their own masks, one quickly after another.
 * Screen readers get the plain sentence once.
 */
export function RevealLines({
  lines,
  className,
  delay = 0,
  as = "h1",
}: {
  /** Each entry is one line; give an element to style a line (e.g. a muted color). */
  lines: { text: string; className?: string }[];
  className?: string;
  delay?: number;
  as?: "h1" | "h2";
}) {
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  return (
    <Tag
      className={className}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      <span className="sr-only">{lines.map((l) => l.text).join(" ")}</span>
      {lines.map((l) => (
        // The mask: bottom padding keeps descenders (g, y, p) from being clipped.
        <span key={l.text} aria-hidden="true" className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span className={`block ${l.className ?? ""}`} variants={line}>
            {l.text}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
