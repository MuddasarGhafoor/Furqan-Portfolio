"use client";

import { ArrowUp } from "lucide-react";

/** Scrolls back to the top, then moves keyboard focus to the main content. */
export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      Back to top
      <span className="grid size-8 place-items-center rounded-full border transition-colors group-hover:border-foreground/40">
        <ArrowUp className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </button>
  );
}
