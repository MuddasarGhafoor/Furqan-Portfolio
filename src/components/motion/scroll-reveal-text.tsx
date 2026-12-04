"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

/*
 * A paragraph that "reads itself": words start faint and light up one by one as the
 * visitor scrolls through it, tied directly to the scroll position.
 */

const tags = { p: motion.p, h2: motion.h2, blockquote: motion.blockquote };

type ScrollRevealTextProps = {
  text: string;
  className?: string;
  as?: keyof typeof tags;
};

export function ScrollRevealText({ text, className, as = "p" }: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  const Tag = tags[as] as typeof motion.p;

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}
          </Word>
        ))}
      </span>
    </Tag>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <>
      <motion.span className="inline-block" style={{ opacity, y }}>
        {children}
      </motion.span>{" "}
    </>
  );
}
