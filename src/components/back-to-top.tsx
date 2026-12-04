"use client";

import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";

/** Glides back to the top of the page, then moves keyboard focus to the main content. */
export function BackToTop() {
  const lenis = useLenis();

  function goUp() {
    const main = document.getElementById("main");
    const done = () => main?.focus({ preventScroll: true });
    if (lenis) lenis.scrollTo(0, { duration: 1.6, onComplete: done });
    else {
      window.scrollTo({ top: 0, behavior: "smooth" });
      done();
    }
  }

  return (
    <button
      type="button"
      onClick={goUp}
      className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
    >
      Back to top
      <span className="grid size-7 place-items-center rounded-full border transition-colors duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
        <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}
