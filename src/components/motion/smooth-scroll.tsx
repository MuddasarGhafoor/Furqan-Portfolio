"use client";

import { ReactLenis } from "lenis/react";

/*
 * Smooth, weighted scrolling (Lenis) so scroll-linked animations glide instead of stepping
 * with each mouse-wheel notch. Touch scrolling stays native. Lenis turns its smoothing off
 * when the visitor prefers reduced motion.
 */

/** True while a menu, dialog or select has locked the page (Base UI sets overflow: hidden). */
function pageIsLocked() {
  return [document.documentElement, document.body].some((el) => {
    const overflow = getComputedStyle(el).overflowY;
    return overflow === "hidden" || overflow === "clip";
  });
}

export function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.085,
        wheelMultiplier: 1,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        // Let locked overlays (the mobile menu, select lists) scroll on their own.
        virtualScroll: () => !pageIsLocked(),
      }}
    />
  );
}
