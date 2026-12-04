"use client";

import { Fragment, isValidElement } from "react";
import { motion, type Variants } from "motion/react";
import { easeOut, viewport } from "@/components/motion/core";
import { cn } from "@/lib/utils";

/*
 * Headline reveal: every word (or letter) rises out of its own mask, one after another,
 * like a title building on a slide. Screen readers get the plain sentence once.
 *
 * Children can be a string, or a string mixed with simple elements whose class should carry
 * over to their words, e.g. `I build <span className="text-muted-foreground">fast</span> apps`.
 */

type Word = { text: string; className?: string };

function collectWords(node: React.ReactNode, className?: string): Word[] {
  if (node == null || typeof node === "boolean") return [];
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
      .split(/\s+/)
      .filter(Boolean)
      .map((text) => ({ text, className }));
  }
  if (Array.isArray(node)) return node.flatMap((child) => collectWords(child, className));
  if (isValidElement<{ children?: React.ReactNode; className?: string }>(node)) {
    return collectWords(node.props.children, cn(className, node.props.className));
  }
  return [];
}

const tags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
  div: motion.div,
  blockquote: motion.blockquote,
};

const piece: Variants = {
  hidden: { y: "115%", rotate: 6, opacity: 0 },
  show: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 1, ease: easeOut } },
};

type RevealTextProps = {
  children: React.ReactNode;
  as?: keyof typeof tags;
  className?: string;
  id?: string;
  /** Split into words (default) or letters. */
  by?: "word" | "char";
  /** Seconds between pieces. */
  stagger?: number;
  delay?: number;
  /** Play on first render instead of when scrolled into view. */
  immediate?: boolean;
};

export function RevealText({
  children,
  as = "p",
  className,
  id,
  by = "word",
  stagger,
  delay = 0,
  immediate = false,
}: RevealTextProps) {
  const Tag = tags[as] as typeof motion.p;
  const words = collectWords(children);
  const plain = words.map((w) => w.text).join(" ");
  const gap = stagger ?? (by === "char" ? 0.028 : 0.055);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: gap, delayChildren: delay } },
  };

  return (
    <Tag
      id={id}
      className={className}
      variants={container}
      initial="hidden"
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport })}
    >
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={i}>
            {/* The mask: padding keeps descenders (g, y, p) from being clipped. */}
            <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
              {by === "word" ? (
                <motion.span className={cn("inline-block origin-bottom-left", word.className)} variants={piece}>
                  {word.text}
                </motion.span>
              ) : (
                Array.from(word.text).map((char, j) => (
                  <motion.span key={j} className={cn("inline-block origin-bottom-left", word.className)} variants={piece}>
                    {char}
                  </motion.span>
                ))
              )}
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
