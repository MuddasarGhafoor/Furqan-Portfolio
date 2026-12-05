"use client";

import { createContext, startTransition, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { onScrollVelocity, prefersReducedMotion, sleep, wake, type Tickable } from "./ticker";

/*
 * A card that behaves like a piece of cloth.
 *
 * At rest it is the plain card: one crisp layer that people read, click and tab through. When the
 * pointer touches it, it scrolls into view, or the page moves fast, it swaps to a stack of thin
 * strips (copies of the card, each showing its own slice) and bends them in 3D with a small spring
 * simulation: the cloth dents under the pointer, ripples when the pointer moves, tilts toward it,
 * and wobbles back flat when let go. The shading follows the angle of the cloth, so folds catch the light.
 * Once it has settled, it swaps back to the plain card.
 *
 * Only transforms and opacity change while it moves, so the browser composites everything on the
 * GPU, and a card that isn't moving costs nothing. Respects "reduce motion" (the card stays still).
 *
 * Children render once for real and once per strip, so keep them presentational: no ids, no state
 * that would drift between copies. Use useIsClothCopy() to render a still version inside the copies.
 */

const ClothCopyContext = createContext(false);

/** True inside the bent copies of a cloth card: render a still, finished version there. */
export function useIsClothCopy() {
  return useContext(ClothCopyContext);
}

type Axis = "x" | "y";

const STEP = 1 / 120;

/** Run `fn` when the browser is idle (or after `timeout` ms at the latest). Returns a cancel function. */
function whenIdle(fn: () => void, timeout: number) {
  // Safari has no requestIdleCallback; a short timeout does the same job there.
  if (typeof (window as { requestIdleCallback?: unknown }).requestIdleCallback === "function") {
    const id = window.requestIdleCallback(fn, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(fn, 40);
  return () => window.clearTimeout(id);
}

/*
 * Cutting strips is the only heavy step (it adds the copies to the page), so it is queued for the
 * whole page: one strip per idle moment, for whichever waiting card is closest to the screen, and
 * the next waits until that has landed. That keeps every frame short even when a dozen cards
 * arrive at once.
 */
type CutJob = { run: () => void; distance: () => number };
const cutQueue = new Set<CutJob>();
let cutting = false;

function pumpCuts() {
  if (cutting || cutQueue.size === 0) return;
  cutting = true;
  whenIdle(() => {
    let next: CutJob | null = null;
    let nearest = Infinity;
    for (const job of cutQueue) {
      const d = job.distance();
      if (d < nearest) {
        nearest = d;
        next = job;
      }
    }
    if (!next) {
      cutting = false;
      return;
    }
    cutQueue.delete(next);
    next.run();
  }, 200);
}

/** Queue a cut; returns a cancel function (a cancelled job never takes a turn). */
function requestCut(run: () => void, distance: () => number) {
  const job = { run, distance };
  cutQueue.add(job);
  pumpCuts();
  return () => {
    cutQueue.delete(job);
  };
}

function cutLanded() {
  cutting = false;
  pumpCuts();
}

type Elements = {
  root: HTMLDivElement;
  body: HTMLDivElement;
  real: HTMLDivElement;
  shadow: HTMLDivElement;
};

type Settings = {
  axis: Axis;
  count: number;
  pinned: boolean;
  tilt: number;
  depth: number;
  sway: number;
  lift: number;
};

class ClothSim implements Tickable {
  z: Float32Array;
  v: Float32Array;
  w = 0;
  h = 0;
  strips: HTMLElement[] = [];
  shades: HTMLElement[] = [];
  wrap: HTMLElement | null = null;
  showingStrips = false;

  rx = 0;
  vrx = 0;
  ry = 0;
  vry = 0;
  rz = 0;
  vrz = 0;
  lift = 0;
  vlift = 0;
  ty = 0;
  vty = 0;
  opacity = 1;
  targetRx = 0;
  targetRy = 0;
  targetLift = 0;

  hovering = false;
  focused = false;
  visible = false;
  /** Where the pointer is along the bending axis, 0 to 1. */
  pointer = 0.5;
  press = 0;
  acc = 0;

  constructor(
    public els: Elements,
    public s: Settings,
  ) {
    this.z = new Float32Array(s.count + 1);
    this.v = new Float32Array(s.count + 1);
  }

  attach(wrap: HTMLElement | null, strips: HTMLElement[], shades: HTMLElement[]) {
    // Start from the plain card, whatever was showing before.
    if (this.wrap && this.wrap !== wrap) this.wrap.style.opacity = "0";
    if (wrap) wrap.style.opacity = "0";
    this.els.real.style.opacity = "";
    this.wrap = wrap;
    this.strips = strips;
    this.shades = shades;
    this.showingStrips = false;
    wake(this);
  }

  get ready() {
    return this.wrap !== null && this.strips.length === this.s.count && this.w > 0;
  }

  /** Gaussian bump centred on the pointer, used for pressing and rippling. */
  bump(u: number, width = 0.2) {
    const d = (u - this.pointer) / width;
    return Math.exp(-0.5 * d * d);
  }

  substep(h: number) {
    const { z, v, s } = this;
    const n = s.count;
    const tension = 2400;
    const stiffness = 150;
    const damping = 13;

    this.press += ((this.hovering ? 1 : 0) - this.press) * Math.min(1, h * 10);
    const push = s.depth * 700 * this.press;

    for (let j = 0; j <= n; j++) {
      if (s.pinned && j === 0) {
        z[0] = 0;
        v[0] = 0;
        continue;
      }
      const left = j > 0 ? z[j - 1] : z[j];
      const right = j < n ? z[j + 1] : z[j];
      let a = tension * (left + right - 2 * z[j]) - stiffness * z[j] - damping * v[j];
      if (push > 0) a -= push * this.bump(j / n);
      v[j] += a * h;
    }
    const limit = s.depth * 3;
    for (let j = 0; j <= n; j++) {
      z[j] = Math.max(-limit, Math.min(limit, z[j] + v[j] * h));
    }

    // The card as a whole: tilt toward the pointer, lift, settle after entering, swing on its pin.
    const k = 230;
    const c = 26;
    this.vrx += (k * (this.targetRx - this.rx) - c * this.vrx) * h;
    this.rx += this.vrx * h;
    this.vry += (k * (this.targetRy - this.ry) - c * this.vry) * h;
    this.ry += this.vry * h;
    this.vlift += (k * (this.targetLift - this.lift) - c * this.vlift) * h;
    this.lift += this.vlift * h;
    this.vty += (260 * -this.ty - 28 * this.vty) * h;
    this.ty += this.vty * h;
    // A looser spring, so hanging pieces swing a few times like a pendulum.
    this.vrz += (90 * -this.rz - 6 * this.vrz) * h;
    this.rz += this.vrz * h;
    if (this.opacity < 1) this.opacity = Math.min(1, this.opacity + h / 0.32);
  }

  step(dt: number) {
    this.acc += dt;
    let steps = 0;
    while (this.acc >= STEP && steps < 8) {
      this.substep(STEP);
      this.acc -= STEP;
      steps++;
    }
    if (steps === 8) this.acc = 0;
    const moving = this.moving();
    this.render();
    return moving;
  }

  moving() {
    let maxV = 0;
    for (let j = 0; j < this.v.length; j++) maxV = Math.max(maxV, Math.abs(this.v[j]));
    const settled = (x: number, vx: number, target = 0) => Math.abs(x - target) < 0.02 && Math.abs(vx) < 0.05;
    return !(
      maxV < 0.4 &&
      Math.abs(this.press - (this.hovering ? 1 : 0)) < 0.01 &&
      settled(this.rx, this.vrx, this.targetRx) &&
      settled(this.ry, this.vry, this.targetRy) &&
      settled(this.lift, this.vlift, this.targetLift) &&
      settled(this.ty, this.vty) &&
      settled(this.rz, this.vrz) &&
      this.opacity >= 1
    );
  }

  render() {
    const { z, s, els } = this;
    const n = s.count;
    let maxZ = 0;
    for (let j = 0; j <= n; j++) maxZ = Math.max(maxZ, Math.abs(z[j]));

    const bent = maxZ > 0.25 && this.ready && !this.focused;
    if (bent !== this.showingStrips && this.wrap) {
      // Both layers stay painted; switching between them only changes opacity on the GPU.
      this.wrap.style.opacity = bent ? "1" : "0";
      els.real.style.opacity = bent ? "0" : "";
      this.showingStrips = bent;
    }

    if (bent) {
      const seg = (s.axis === "x" ? this.w : this.h) / n;
      // Shade at each node, from the slope around it. Light comes from the top left, so surfaces
      // turning right (or down, for hanging cloth) fall into shadow, and dents are a touch darker.
      const shadeAt = (j: number) => {
        const a = z[Math.max(0, j - 1)];
        const b = z[Math.min(n, j + 1)];
        const slope = (b - a) / (seg * (j === 0 || j === n ? 1 : 2));
        const facing = s.axis === "x" ? -slope : slope;
        const dent = Math.max(0, -z[j]) / (s.depth * 10);
        return Math.min(0.2, Math.max(0, facing * 0.9) + Math.min(0.06, dent));
      };
      let left = shadeAt(0);
      for (let j = 0; j < n; j++) {
        const right = shadeAt(j + 1);
        const dz = z[j + 1] - z[j];
        const len = Math.hypot(seg, dz);
        const angle = Math.atan2(dz, seg);
        const at = j * seg;
        this.strips[j].style.transform =
          s.axis === "x"
            ? `translate3d(${at}px,0,${z[j]}px) rotateY(${-angle}rad) scaleX(${len / seg})`
            : `translate3d(0,${at}px,${z[j]}px) rotateX(${angle}rad) scaleY(${len / seg})`;
        // Two fading overlays per strip blend the shade smoothly from one edge to the other,
        // so the folds look continuous instead of banded.
        this.shades[j * 2].style.opacity = left.toFixed(3);
        this.shades[j * 2 + 1].style.opacity = right.toFixed(3);
        left = right;
      }
    }

    els.body.style.transform =
      `translate3d(0,${this.ty.toFixed(2)}px,${this.lift.toFixed(2)}px) ` +
      `rotateX(${this.rx.toFixed(3)}deg) rotateY(${this.ry.toFixed(3)}deg) rotateZ(${this.rz.toFixed(3)}deg)`;
    els.root.style.opacity = this.opacity < 1 ? this.opacity.toFixed(3) : "";
    const raised = Math.max(0, Math.min(1, this.lift / Math.max(1, s.lift)));
    els.shadow.style.opacity = (raised * 0.9).toFixed(3);
    els.shadow.style.transform = `translateY(${(raised * 10).toFixed(2)}px) scale(${(0.92 + raised * 0.08).toFixed(3)})`;
  }

  /** The "landing" when the card first scrolls into view: it rises, tips flat and its cloth settles. */
  enter() {
    this.ty = 44;
    this.vty = 0;
    this.rx = this.s.pinned ? 0 : 14;
    this.opacity = 0;
    if (this.ready) {
      const n = this.s.count;
      const amp = this.s.depth * 1.6;
      for (let j = 0; j <= n; j++) {
        const u = j / n;
        this.z[j] = amp * Math.sin(Math.PI * 2 * u + 0.6) * (this.s.pinned ? u : 1);
      }
    }
    if (this.s.pinned) this.rz = Math.random() > 0.5 ? 6 : -6;
    wake(this);
  }

  pointerAt(clientX: number, clientY: number, moved: boolean) {
    const rect = this.els.root.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const next = this.s.axis === "x" ? px : py;
    if (moved && this.ready) {
      // Moving across the cloth sends a ripple out from under the pointer.
      const travel = Math.abs(next - this.pointer);
      const kick = Math.min(this.s.depth * 6, travel * this.s.depth * 90);
      for (let j = 0; j <= this.s.count; j++) this.v[j] -= kick * this.bump(j / this.s.count, 0.16);
      if (this.s.pinned) this.vrz += (next - this.pointer) * 40;
    }
    this.pointer = next;
    const { tilt, pinned } = this.s;
    this.targetRx = pinned ? 0 : (0.5 - py) * tilt;
    this.targetRy = (px - 0.5) * tilt * (pinned ? 0.7 : 1);
    wake(this);
  }

  release() {
    this.hovering = false;
    this.targetRx = 0;
    this.targetRy = 0;
    this.targetLift = 0;
    wake(this);
  }

  tap(clientX: number, clientY: number) {
    this.pointerAt(clientX, clientY, false);
    if (this.ready) {
      for (let j = 0; j <= this.s.count; j++) this.v[j] -= this.s.depth * 24 * this.bump(j / this.s.count);
    }
    if (this.s.pinned) this.vrz += (this.pointer - 0.5) * 60;
    wake(this);
  }

  flutter(velocity: number) {
    if (!this.visible) return;
    const push = Math.max(-2500, Math.min(2500, velocity)) * 0.02 * this.s.sway;
    if (Math.abs(push) < 1) return;
    if (this.ready) {
      const n = this.s.count;
      for (let j = 0; j <= n; j++) {
        const u = j / n;
        this.v[j] += push * (this.s.pinned ? u : Math.sin(Math.PI * u));
      }
    }
    if (this.s.pinned) this.vrz += push * 0.08;
    wake(this);
  }
}

type ClothCardProps = {
  children: React.ReactNode;
  /** Classes for the outer box (e.g. `h-full` inside a grid). */
  className?: string;
  /** "x": the cloth bends across its width. "y": it billows from top to bottom (best with `pinned`). */
  axis?: Axis;
  /** How many strips the card is cut into; more is smoother and costs a little more. */
  strips?: number;
  /** Hold the top edge still, like fabric hanging from a clip. It swings instead of tilting forward. */
  pinned?: boolean;
  /** Largest tilt toward the pointer, in degrees. */
  tilt?: number;
  /** How far the pointer presses in, in px. */
  depth?: number;
  /** How far the card lifts toward the viewer on hover, in px. */
  lift?: number;
  /** How much it flutters when the page scrolls fast (0 turns it off). */
  sway?: number;
  /** Play the landing when it first scrolls into view. */
  enter?: boolean;
  /** Seconds to wait before landing, to stagger a row of cards. */
  delay?: number;
};

export function ClothCard({
  children,
  className,
  axis = "x",
  strips = 10,
  pinned = false,
  tilt = 7,
  depth = 20,
  lift = 12,
  sway = 1,
  enter = true,
  delay = 0,
}: ClothCardProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const realRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stripRefs = useRef<HTMLDivElement[]>([]);
  const shadeRefs = useRef<HTMLDivElement[]>([]);
  const simRef = useRef<ClothSim | null>(null);
  const [armed, setArmed] = useState(false);
  const [far, setFar] = useState(false);
  /** How many strips have been cut so far: they are added a couple at a time, in idle moments. */
  const [cut, setCut] = useState(0);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  // The simulation, its observers and the scroll flutter.
  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    const real = realRef.current;
    const shadow = shadowRef.current;
    if (!root || !body || !real || !shadow || prefersReducedMotion()) return;

    const sim = new ClothSim({ root, body, real, shadow }, { axis, count: strips, pinned, tilt, depth, sway, lift });
    simRef.current = sim;

    const measure = () => {
      sim.w = real.offsetWidth;
      sim.h = real.offsetHeight;
      setSize((prev) => (prev && prev.w === sim.w && prev.h === sim.h ? prev : { w: sim.w, h: sim.h }));
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(real);

    // Strips cut earlier (before a prop change) are handed straight to the new simulation.
    if (wrapRef.current) sim.attach(wrapRef.current, stripRefs.current.slice(0, strips), shadeRefs.current.slice(0, strips * 2));

    // Start cutting the strips a little before the card arrives.
    const near = new IntersectionObserver((entries) => entries[0]?.isIntersecting && setArmed(true), { rootMargin: "400px 0px" });
    // Far off screen, the strips are put away again (in idle time) so the page never holds them all.
    const far = new IntersectionObserver(
      (entries) => {
        if (entries[0] && !entries[0].isIntersecting && !sim.hovering) setFar(true);
        else setFar(false);
      },
      { rootMargin: "1400px 0px" },
    );
    far.observe(root);
    near.observe(root);

    // Cards that start below the fold wait hidden, then land when they scroll in.
    let pending = enter && root.getBoundingClientRect().top > window.innerHeight * 0.95;
    if (pending) root.style.opacity = "0";
    let timer = 0;
    const seen = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        sim.visible = entry.isIntersecting;
        if (entry.isIntersecting && pending) {
          pending = false;
          timer = window.setTimeout(() => sim.enter(), delay * 1000);
        }
      },
      { threshold: 0.12 },
    );
    seen.observe(root);

    const unsubscribe = sway > 0 ? onScrollVelocity((velocity) => sim.flutter(velocity)) : () => {};

    return () => {
      sleep(sim);
      resize.disconnect();
      near.disconnect();
      far.disconnect();
      seen.disconnect();
      unsubscribe();
      window.clearTimeout(timer);
      root.style.opacity = "";
      body.style.transform = "";
      real.style.opacity = "";
      simRef.current = null;
    };
  }, [axis, strips, pinned, tilt, depth, sway, lift, enter, delay]);

  // Cut one more strip whenever it's this card's turn in the queue.
  const waiting = useRef(false);
  useEffect(() => {
    // The previous cut has landed on the page: let the next card (or this one) go.
    if (waiting.current) {
      waiting.current = false;
      cutLanded();
    }
    const putAway = far && cut > 0;
    if (!putAway && (!armed || far || cut >= strips)) return;
    return requestCut(
      () => {
        waiting.current = true;
        startTransition(() => {
          if (putAway) {
            setCut(0);
            setArmed(false);
          } else setCut((c) => Math.min(strips, c + 1));
        });
      },
      () => {
        const root = rootRef.current;
        if (!root) return Infinity;
        const rect = root.getBoundingClientRect();
        // Putting strips away is never urgent; cutting for the card on screen is.
        return Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2) + (putAway ? 1e6 : 0);
      },
    );
  }, [armed, far, cut, strips]);
  useEffect(
    () => () => {
      // Unmounted mid-cut: don't hold up the queue.
      if (waiting.current) {
        waiting.current = false;
        cutLanded();
      }
    },
    [],
  );

  // Hand the strips to the simulation once they are all cut.
  useEffect(() => {
    const done = armed && cut >= strips;
    simRef.current?.attach(done ? wrapRef.current : null, stripRefs.current.slice(0, strips), shadeRefs.current.slice(0, strips * 2));
  }, [armed, cut, size, strips]);

  const seg = size ? (axis === "x" ? size.w : size.h) / strips : 0;

  return (
    <div
      ref={rootRef}
      className={cn("group relative [perspective:1100px]", className)}
      onPointerEnter={(e) => {
        const sim = simRef.current;
        if (!sim || e.pointerType !== "mouse") return;
        if (!armed) setArmed(true);
        sim.hovering = true;
        sim.targetLift = lift;
        sim.pointerAt(e.clientX, e.clientY, false);
      }}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" && simRef.current?.hovering) simRef.current.pointerAt(e.clientX, e.clientY, true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") simRef.current?.release();
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") simRef.current?.tap(e.clientX, e.clientY);
      }}
      onFocus={() => {
        const sim = simRef.current;
        if (!sim) return;
        // Keyboard focus keeps the plain card on screen so the focus ring stays visible.
        sim.focused = true;
        sim.targetLift = lift * 0.6;
        wake(sim);
      }}
      onBlur={(e) => {
        const sim = simRef.current;
        if (!sim || e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        sim.focused = false;
        if (!sim.hovering) sim.targetLift = 0;
        wake(sim);
      }}
    >
      {/* Soft contact shadow that grows as the card lifts. */}
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[8%] -bottom-1 h-10 rounded-[50%] bg-black/20 opacity-0 blur-xl will-change-[opacity,transform] dark:bg-black/60"
      />
      <div
        ref={bodyRef}
        className="relative h-full [transform-style:preserve-3d]"
        style={{ transformOrigin: pinned ? "50% 0%" : "50% 50%" }}
      >
        <div ref={realRef} className="relative h-full will-change-[opacity]">
          {children}
        </div>
        {armed && cut > 0 && size && seg > 0 && (
          <div
            ref={wrapRef}
            aria-hidden="true"
            inert
            // Its own perspective, so it can fade as one layer without flattening the bend.
            className="pointer-events-none absolute inset-0 will-change-[opacity]"
            style={{ opacity: 0, perspective: "1100px" }}
          >
            <ClothCopyContext value={true}>
              {Array.from({ length: Math.min(cut, strips) }, (_, j) => (
                <div
                  key={j}
                  ref={(el) => {
                    if (el) stripRefs.current[j] = el;
                  }}
                  // Promoted to a GPU layer as soon as it is cut (in idle time), so the first bend
                  // doesn't have to create and paint ten layers at once.
                  className="absolute top-0 left-0 origin-top-left overflow-hidden will-change-transform [backface-visibility:hidden] [contain:strict]"
                  style={
                    axis === "x"
                      ? { width: seg + 1, height: size.h, transform: `translate3d(${j * seg}px,0,0)` }
                      : { width: size.w, height: seg + 1, transform: `translate3d(0,${j * seg}px,0)` }
                  }
                >
                  <div
                    data-cloth-copy=""
                    className="absolute"
                    style={
                      axis === "x"
                        ? { left: -j * seg, top: 0, width: size.w, height: size.h }
                        : { left: 0, top: -j * seg, width: size.w, height: size.h }
                    }
                  >
                    {children}
                  </div>
                  {/* Light on the fold: their own GPU layers, so only their opacity changes per frame. */}
                  <div
                    ref={(el) => {
                      if (el) shadeRefs.current[j * 2] = el;
                    }}
                    className={cn(
                      "absolute inset-0 opacity-0 will-change-[opacity]",
                      axis === "x" ? "bg-linear-to-r" : "bg-linear-to-b",
                      "from-black to-transparent",
                    )}
                  />
                  <div
                    ref={(el) => {
                      if (el) shadeRefs.current[j * 2 + 1] = el;
                    }}
                    className={cn(
                      "absolute inset-0 opacity-0 will-change-[opacity]",
                      axis === "x" ? "bg-linear-to-l" : "bg-linear-to-t",
                      "from-black to-transparent",
                    )}
                  />
                </div>
              ))}
            </ClothCopyContext>
          </div>
        )}
      </div>
    </div>
  );
}
