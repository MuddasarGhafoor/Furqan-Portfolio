/*
 * The site's animation toolkit. Import from "@/components/motion".
 * Everything is short (about half a second) and moves only transform and opacity.
 *
 *   FadeIn, Stagger/StaggerItem  entrances when content scrolls into view
 *   RevealLines                  headlines whose lines slide up out of a mask
 *   CountUp                      numbers that count up
 *   Magnetic                     buttons that lean toward the mouse
 *   PageTransition               quick transitions between pages
 *
 * Cloth (bending cards, the WebGL hero banner, hanging tags) lives in "@/components/cloth".
 */

export { MotionProvider, FadeIn, Stagger, StaggerItem, RevealLines, easeOut, viewport } from "./core";
export type { StaggerVariant } from "./core";
export { CountUp } from "./count-up";
export { Magnetic } from "./magnetic";
export { PageTransition } from "./page-transition";
