import { ViewTransition } from "react";

/*
 * Slide transitions between pages, using the browser's View Transitions API through React.
 * Links tag each navigation as "nav-forward" or "nav-back" (see components/link.tsx), and the
 * CSS in globals.css turns those into a slide-deck "push": the old page drifts away while the
 * new one wipes in from the side. Browsers without support simply switch pages.
 *
 * Wrap the content of every page.tsx in this (not the layout: layouts never unmount).
 */

const enter = { "nav-forward": "slide-in-forward", "nav-back": "slide-in-back", default: "none" };
const exit = { "nav-forward": "slide-out-forward", "nav-back": "slide-out-back", default: "none" };

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={enter} exit={exit} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
