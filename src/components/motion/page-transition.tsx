import { ViewTransition } from "react";

/*
 * Page changes, using the browser's View Transitions API through React.
 * Links tag each navigation as "nav-forward" or "nav-back" (see components/link.tsx); the CSS in
 * globals.css turns those into a quick lift-and-settle in that direction (about a third of a second).
 * Browsers without support simply switch pages.
 *
 * Wrap the content of every page.tsx in this (not the layout: layouts never unmount).
 */

const enter = { "nav-forward": "page-in-forward", "nav-back": "page-in-back", default: "none" };
const exit = { "nav-forward": "page-out-forward", "nav-back": "page-out-back", default: "none" };

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={enter} exit={exit} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
