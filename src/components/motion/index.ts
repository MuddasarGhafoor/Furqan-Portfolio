/*
 * The site's animation toolkit. Import from "@/components/motion".
 *
 *   FadeIn, Stagger/StaggerItem  entrances when content scrolls into view
 *   RevealText                   headlines that rise word by word (or letter by letter)
 *   ScrollRevealText             paragraphs that light up word by word while scrolling
 *   ClipReveal                   a wipe that uncovers images and panels
 *   DrawLine                     hairlines that draw themselves
 *   Parallax                     scroll-linked drift, zoom and fade
 *   CountUp                      numbers that count up
 *   Marquee                      endless ribbons that react to scroll speed
 *   Magnetic                     buttons that lean toward the mouse
 *   RotatingWords                a headline line that keeps changing
 *   PageTransition               slide transitions between pages
 */

export { MotionProvider, FadeIn, Stagger, StaggerItem, easeOut, easeInOut, viewport } from "./core";
export type { StaggerVariant } from "./core";
export { RevealText } from "./reveal-text";
export { ScrollRevealText } from "./scroll-reveal-text";
export { ClipReveal } from "./clip-reveal";
export { DrawLine } from "./draw-line";
export { Parallax } from "./parallax";
export { CountUp } from "./count-up";
export { Marquee } from "./marquee";
export { Magnetic } from "./magnetic";
export { RotatingWords } from "./rotating-words";
export { ScrollProgress } from "./scroll-progress";
export { SmoothScroll } from "./smooth-scroll";
export { PageTransition } from "./page-transition";
