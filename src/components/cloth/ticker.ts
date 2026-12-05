/*
 * One shared animation loop for every cloth on the page.
 * Each cloth asks to be woken when something pushes it, steps its physics on each frame, and
 * drops out as soon as it has settled. With nothing moving, no frame callbacks run at all.
 */

export type Tickable = {
  /** Advance by `dt` seconds. Return false once settled, to be taken off the loop. */
  step: (dt: number) => boolean;
};

const active = new Set<Tickable>();
let frame = 0;
let last = 0;

function loop(now: number) {
  // Clamp long gaps (a background tab, a slow frame) so the physics never jumps.
  const dt = Math.min(1 / 30, Math.max(0, (now - last) / 1000));
  last = now;
  for (const item of active) {
    if (!item.step(dt)) active.delete(item);
  }
  frame = active.size > 0 ? requestAnimationFrame(loop) : 0;
}

export function wake(item: Tickable) {
  active.add(item);
  if (!frame) {
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }
}

export function sleep(item: Tickable) {
  active.delete(item);
}

/* Scroll speed, shared: cloths on screen flutter a little when the page moves fast. */

type ScrollListener = (velocity: number) => void;
const scrollListeners = new Set<ScrollListener>();
let lastY = 0;
let lastT = 0;
let listening = false;

function onScroll() {
  const y = window.scrollY;
  const t = performance.now();
  const dt = Math.max(8, t - lastT);
  // Pixels per second, positive when scrolling down.
  const velocity = ((y - lastY) / dt) * 1000;
  lastY = y;
  lastT = t;
  for (const listener of scrollListeners) listener(velocity);
}

export function onScrollVelocity(listener: ScrollListener) {
  if (!listening) {
    lastY = window.scrollY;
    lastT = performance.now();
    window.addEventListener("scroll", onScroll, { passive: true });
    listening = true;
  }
  scrollListeners.add(listener);
  return () => {
    scrollListeners.delete(listener);
  };
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
