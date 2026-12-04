"use client";

import { MotionConfig, motion, type Variants } from "motion/react";

/*
 * Base animation helpers built on Motion (motion.dev). They work from server components:
 * each one only wraps the children you pass in. Everything respects the visitor's
 * "reduce motion" setting through MotionProvider (movement is dropped, fades stay).
 */

/** Fast start, long soft landing: the "slide build" feel used across the site. */
export const easeOut = [0.16, 1, 0.3, 1] as const;
export const easeInOut = [0.76, 0, 0.24, 1] as const;
/** Play once, a little after the element's top edge enters the screen. */
export const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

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
  /** Start slightly blurred, like a camera pulling focus. */
  blur?: boolean;
  /** Animate on first render instead of when scrolled into view (for content above the fold). */
  immediate?: boolean;
};

/** Fades and slides its content in. */
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.9,
  y = 28,
  x = 0,
  blur = false,
  immediate = false,
}: FadeInProps) {
  // Dropping the filter afterwards keeps finished elements off their own compositing layer.
  const target = { opacity: 1, y: 0, x: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, filter: blur ? "blur(10px)" : "blur(0px)" }}
      {...(immediate ? { animate: target } : { whileInView: target, viewport })}
      transition={{ duration, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

export type StaggerVariant = "rise" | "flip" | "scale" | "left" | "right";

const show = (extra: Record<string, number | string> = {}) => ({
  opacity: 1,
  y: 0,
  x: 0,
  scale: 1,
  rotateX: 0,
  filter: "blur(0px)",
  ...extra,
  transition: { duration: 0.95, ease: easeOut },
  transitionEnd: { filter: "none" },
});

const itemVariants: Record<StaggerVariant, Variants> = {
  rise: { hidden: { opacity: 0, y: 48, filter: "blur(6px)" }, show: show() },
  // Tilts up from the table toward the viewer, like a card being turned over.
  flip: { hidden: { opacity: 0, y: 70, rotateX: 28, transformPerspective: 1200 }, show: show() },
  scale: { hidden: { opacity: 0, scale: 0.86, filter: "blur(6px)" }, show: show() },
  left: { hidden: { opacity: 0, x: -48 }, show: show() },
  right: { hidden: { opacity: 0, x: 48 }, show: show() },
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

/** Plays its <StaggerItem> children one after another, like bullet points building on a slide. */
export function Stagger({ children, className, as = "div", stagger = 0.11, delay = 0, immediate = false }: StaggerProps) {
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
  figure: motion.figure,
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
