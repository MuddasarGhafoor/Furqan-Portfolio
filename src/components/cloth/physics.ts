import type { Tickable } from "./ticker";

/* Shared pieces for the cloth simulations: springs, light, and the parts every card has. */

/** Fixed physics step, in seconds. */
export const STEP = 1 / 120;
/** Distance from the viewer to the page, in px (same as CSS `perspective`). */
export const PERSPECTIVE = 1100;
export const DEG = Math.PI / 180;

/** Light from the top left, a little in front. */
export const LIGHT = (() => {
  const x = -0.42;
  const y = -0.62;
  const z = 0.66;
  const m = Math.hypot(x, y, z);
  return [x / m, y / m, z / m] as const;
})();

export const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/**
 * How far a surface facing along this unit normal has turned away from the light (0 to 1, positive)
 * or toward it (0 to -1), compared with lying flat.
 */
export function sheenFor(nx: number, ny: number, nz: number) {
  const facing = nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2] - LIGHT[2];
  // A gentle response, so deeper waves don't make the tint any stronger.
  return facing < 0 ? Math.min(1, -facing * 3.8) : -Math.min(1, facing * 4.2);
}

/** A damped spring toward `target`. */
export class Spring {
  v = 0;
  target = 0;
  constructor(
    public x: number,
    readonly k: number,
    readonly c: number,
  ) {}
  step(h: number) {
    this.v += (this.k * (this.target - this.x) - this.c * this.v) * h;
    this.x += this.v * h;
  }
  set(x: number) {
    this.x = x;
    this.v = 0;
  }
  settled(eps: number) {
    return Math.abs(this.x - this.target) < eps && Math.abs(this.v) < eps * 4;
  }
}

/** The card's own elements: the outer box, the moving body, the plain card, and its shadow. */
export type SimDom = { root: HTMLElement; body: HTMLElement; real: HTMLElement; shadow: HTMLElement };

/** What the card component asks of a simulation, whatever it is made of. */
export interface ClothSim extends Tickable {
  hovering: boolean;
  visible: boolean;
  entered: boolean;
  setSize(w: number, h: number): void;
  hoverStart(x: number, y: number): void;
  pointerAt(x: number, y: number, moved: boolean): void;
  pressDown(): void;
  pressUp(): void;
  release(): void;
  tap(x: number, y: number): void;
  focus(on: boolean): void;
  flutter(velocity: number): void;
  enter(index: number): void;
}

/** The parts that move the same way for every material: the entrance rise and fade, and the shadow. */
export function paintBody(dom: SimDom, ty: number, opacity: number, height: number) {
  dom.body.style.transform = Math.abs(ty) > 0.05 ? `translate3d(0,${ty.toFixed(2)}px,0)` : "";
  dom.root.style.opacity = opacity < 1 ? opacity.toFixed(3) : "";
  const h = clamp(height, 0, 1);
  dom.shadow.style.opacity = (h * 0.55).toFixed(3);
  dom.shadow.style.transform = `translateY(${(h * 6).toFixed(2)}px) scale(${(0.94 + h * 0.06).toFixed(3)})`;
}

/** Runs `substep` at a fixed rate for however much time has passed. */
export function advance(sim: { acc: number; substep: (h: number) => void }, dt: number) {
  sim.acc += dt;
  let steps = 0;
  while (sim.acc >= STEP && steps < 8) {
    sim.substep(STEP);
    sim.acc -= STEP;
    steps++;
  }
  if (steps === 8) sim.acc = 0;
}
