"use client";

import { createContext, startTransition, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { cutLanded, requestCut } from "./cut-queue";
import { gridFor, LIGHT_PAD, LIGHT_RES, lightReach, MESH, MeshSim, type MeshMaterial } from "./mesh";
import { onScrollVelocity, prefersReducedMotion, sleep } from "./ticker";

/*
 * A card made of something soft.
 *
 * At rest it is the plain card: one crisp layer that people read, click and tab through. Once it
 * gets near the screen it quietly makes copies of itself, a few in each idle moment. When the
 * pointer touches it, it scrolls in, or the page moves fast, the copies take over and move in 3D;
 * once it has settled, it swaps back to the plain card. How it moves depends on its material
 * (see mesh.ts):
 *
 *   pillow   swells toward you under the pointer like a lens, sinks when pressed
 *   silk     a thin sheet; the pointer sends ripples running across it
 *   hanging  hangs from a pin; turns, swings and twists when brushed
 *   flag     waves in a breeze while the pointer is over it
 *
 * Only transforms and opacity change while it moves (plus the light on each tile), so the browser
 * composites it on the GPU, and a card that isn't moving costs nothing. Respects "reduce motion".
 *
 * Children render once for real and once per copy, so keep them presentational: no ids, no state
 * that would drift between copies. Use useIsClothCopy() to render a still version inside the copies.
 */

export type Material = MeshMaterial;

const ClothCopyContext = createContext(false);

/** True inside the copies of a cloth card: render a still, finished version there. */
export function useIsClothCopy() {
  return useContext(ClothCopyContext);
}

/** Rounds the light on the four corner tiles to match the card's own corners. */
function cornerRadius(i: number, j: number, cols: number, rows: number, r: number) {
  if (!r) return undefined;
  const left = i === 0;
  const right = i === cols - 1;
  const top = j === 0;
  const bottom = j === rows - 1;
  if (top && left) return `${r}px 0 0 0`;
  if (top && right) return `0 ${r}px 0 0`;
  if (bottom && right) return `0 0 ${r}px 0`;
  if (bottom && left) return `0 0 0 ${r}px`;
  return undefined;
}

/**
 * A mask that fades a light patch in across `before` and out across `after` (each a share of the
 * tile, 0 at the card's own edges): rising over the whole overlap, so neighbours always sum to one.
 */
function fade(to: "right" | "bottom", before: number, after: number, size: number) {
  const a = before ? `transparent 0px, #000 ${2 * before * size}px` : "#000 0px";
  const b = after ? `#000 calc(100% - ${2 * after * size}px), transparent 100%` : "#000 100%";
  return `linear-gradient(to ${to}, ${a}, ${b})`;
}

type ClothCardProps = {
  children: React.ReactNode;
  /** Classes for the outer box (e.g. `h-full` inside a grid). */
  className?: string;
  /** What the card is made of; each one moves its own way. */
  material?: Material;
  /** Scales how far it moves (1 is the material's own feel). */
  strength?: number;
  /** How much it reacts when the page scrolls fast (0 turns it off). */
  sway?: number;
  /** Play the material's entrance when it first scrolls into view. */
  enter?: boolean;
  /** Seconds to wait before the entrance, to stagger a row of cards. */
  delay?: number;
  /** Most tiles to cut a soft card into: more bends smoother and costs a little more. */
  maxTiles?: number;
};

let entries = 0;

export function ClothCard({
  children,
  className,
  material = "pillow",
  strength = 1,
  sway = 1,
  enter = true,
  delay = 0,
  maxTiles,
}: ClothCardProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const realRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<HTMLDivElement[]>([]);
  const lightRefs = useRef<HTMLDivElement[]>([]);
  const shadeRefs = useRef<HTMLCanvasElement[]>([]);
  /** Roughly how heavy one copy of the card is (its element count): light cards make many copies at once. */
  const weightRef = useRef(40);
  const simRef = useRef<MeshSim | null>(null);
  const enteredRef = useRef(false);

  /** Close enough to the screen to start making copies. */
  const [armed, setArmed] = useState(false);
  /** Far enough away to put the copies away again. */
  const [far, setFar] = useState(false);
  /** How many copies have been made so far. */
  const [cut, setCut] = useState(0);
  const [size, setSize] = useState<{ w: number; h: number; r: number } | null>(null);
  // Phones and tablets get fewer, larger tiles.
  const [coarse] = useState(() => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches);

  const config = MESH[material];
  const budget = Math.max(4, Math.round((maxTiles ?? config.maxTiles) * (coarse ? 0.6 : 1)));
  const [cols, rows] = size ? gridFor(size.w, size.h, config.tile, budget) : [0, 0];
  const count = cols * rows;

  // Measure the card (and its corner rounding, to match the light to it).
  useEffect(() => {
    const real = realRef.current;
    if (!real || prefersReducedMotion()) return;
    const measure = () => {
      const w = real.offsetWidth;
      const h = real.offsetHeight;
      weightRef.current = real.getElementsByTagName("*").length + 1;
      const first = real.firstElementChild;
      const r = first ? Number.parseFloat(getComputedStyle(first).borderTopLeftRadius) || 0 : 0;
      setSize((prev) => (prev && prev.w === w && prev.h === h && prev.r === r ? prev : { w, h, r }));
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(real);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    const real = realRef.current;
    const shadow = shadowRef.current;
    if (!root || !body || !real || !shadow || !cols || prefersReducedMotion()) return;

    const dom = { root, body, real, shadow };
    const sim = new MeshSim(dom, material, cols, rows, strength, sway);
    sim.entered = enteredRef.current;
    simRef.current = sim;
    sim.setSize(real.offsetWidth, real.offsetHeight);

    // Start making copies a little before the card arrives, and put them away when it is far off.
    const near = new IntersectionObserver((e) => e[0]?.isIntersecting && setArmed(true), { rootMargin: "500px 0px" });
    const away = new IntersectionObserver((e) => setFar(Boolean(e[0] && !e[0].isIntersecting && !sim.hovering)), {
      rootMargin: "1400px 0px",
    });
    near.observe(root);
    away.observe(root);

    // Cards that start below the fold wait hidden, then make their entrance when they scroll in.
    let pending = enter && !enteredRef.current && root.getBoundingClientRect().top > window.innerHeight * 0.95;
    if (!pending) enteredRef.current = true;
    if (pending) root.style.opacity = "0";
    let timer = 0;
    const seen = new IntersectionObserver(
      (e) => {
        const entry = e[0];
        if (!entry) return;
        sim.visible = entry.isIntersecting;
        if (entry.isIntersecting && pending) {
          pending = false;
          enteredRef.current = true;
          const index = entries++;
          timer = window.setTimeout(() => sim.enter(index), delay * 1000);
        }
      },
      { threshold: 0.12 },
    );
    seen.observe(root);

    const unsubscribe = sway > 0 ? onScrollVelocity((velocity) => sim.flutter(velocity)) : () => {};

    return () => {
      sleep(sim);
      near.disconnect();
      away.disconnect();
      seen.disconnect();
      unsubscribe();
      window.clearTimeout(timer);
      root.style.opacity = "";
      body.style.transform = "";
      real.style.opacity = "";
      simRef.current = null;
    };
  }, [material, cols, rows, strength, sway, enter, delay]);

  // A new size: the copies re-lay themselves out (React), and the simulation follows.
  useEffect(() => {
    if (size) simRef.current?.setSize(size.w, size.h);
  }, [size]);

  // Make more copies whenever it's this card's turn in the queue (or put them all away).
  const waiting = useRef(false);
  useEffect(() => {
    // The previous batch has landed on the page: let the next card (or this one) go.
    if (waiting.current) {
      waiting.current = false;
      cutLanded();
    }
    const putAway = far && cut > 0;
    if (!putAway && (!armed || far || !count || cut >= count)) return;
    return requestCut(
      () => {
        waiting.current = true;
        const batch = Math.max(1, Math.min(12, Math.floor(160 / weightRef.current)));
        startTransition(() => {
          if (putAway) {
            setCut(0);
            setArmed(false);
          } else setCut((c) => Math.min(count, c + batch));
        });
      },
      () => {
        const root = rootRef.current;
        if (!root) return Infinity;
        const rect = root.getBoundingClientRect();
        // Putting copies away is never urgent; making them for the card on screen is.
        return Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2) + (putAway ? 1e6 : 0);
      },
    );
  }, [armed, far, cut, count]);
  useEffect(
    () => () => {
      // Unmounted mid-batch: don't hold up the queue.
      if (waiting.current) {
        waiting.current = false;
        cutLanded();
      }
    },
    [],
  );

  // Hand the copies to the simulation once they are all made.
  useEffect(() => {
    const sim = simRef.current;
    const wrap = wrapRef.current;
    if (!sim) return;
    const done = armed && count > 0 && cut >= count;
    sim.attach(
      done && wrap
        ? {
            wrap,
            tiles: tileRefs.current.slice(0, count),
            lights: lightRefs.current.slice(0, count),
            shades: shadeRefs.current.slice(0, count),
          }
        : null,
    );
  }, [armed, cut, count, size, cols, rows, material, strength, sway, enter, delay]);

  const local = (e: React.PointerEvent) => {
    const rect = realRef.current?.getBoundingClientRect();
    return rect ? ([e.clientX - rect.left, e.clientY - rect.top] as const) : ([0, 0] as const);
  };

  let copies: React.ReactNode = null;
  if (armed && cut > 0 && size && count > 0) {
    const tw = size.w / cols;
    const th = size.h / rows;
    // The light canvas's hidden margin, as a share of the patch.
    const pad = LIGHT_PAD * 100;
    const made = Array.from({ length: Math.min(cut, count) }, (_, t) => [t, t % cols, Math.floor(t / cols)] as const);
    copies = (
      <>
        {made.map(([t, i, j]) => (
          <div
            key={t}
            ref={(el) => {
              if (el) tileRefs.current[t] = el;
            }}
            // Its own GPU layer from the moment it's made, so the first bend paints nothing.
            // One pixel wider and taller than its patch, so neighbours overlap and no seam shows.
            className="absolute top-0 left-0 origin-top-left overflow-hidden will-change-transform [backface-visibility:hidden] [contain:strict]"
            style={{
              width: tw + (i < cols - 1 ? 1 : 0),
              height: th + (j < rows - 1 ? 1 : 0),
              transform: `translate3d(${i * tw}px,${j * th}px,0)`,
            }}
          >
            <div data-cloth-copy="" className="absolute" style={{ left: -i * tw, top: -j * th, width: size.w, height: size.h }}>
              {children}
            </div>
          </div>
        ))}
        {/* Light and shadow over the card, one patch per tile, each moving with its tile. A patch
            reaches halfway into its neighbours and fades out across them, and the patches add up
            (plus-lighter, inside their own group), so together they give exactly the full light with
            no line where tiles meet. */}
        <div className="absolute inset-0 isolate">
          {made.map(([t, i, j]) => {
            const [l, r, top, bottom] = lightReach(i, j, cols, rows);
            const radius = cornerRadius(i, j, cols, rows, size.r);
            return (
              <div
                key={t}
                ref={(el) => {
                  if (el) lightRefs.current[t] = el;
                }}
                className="absolute top-0 left-0 origin-top-left will-change-transform [backface-visibility:hidden]"
                style={{ width: tw, height: th, mixBlendMode: "plus-lighter", transform: `translate3d(${i * tw}px,${j * th}px,0)` }}
              >
                <div
                  className={cn("absolute", radius && "overflow-hidden")}
                  style={{
                    left: -l * tw,
                    top: -top * th,
                    width: (1 + l + r) * tw,
                    height: (1 + top + bottom) * th,
                    borderRadius: radius,
                    maskImage: `${fade("right", l, r, tw)}, ${fade("bottom", top, bottom, th)}`,
                    maskComposite: "intersect",
                  }}
                >
                  <canvas
                    ref={(el) => {
                      if (el) shadeRefs.current[t] = el;
                    }}
                    width={LIGHT_RES}
                    height={LIGHT_RES}
                    className="absolute block max-w-none"
                    style={{ left: `${-pad}%`, top: `${-pad}%`, width: `${100 + 2 * pad}%`, height: `${100 + 2 * pad}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <div
      ref={rootRef}
      className={cn("group relative", className)}
      onPointerEnter={(e) => {
        const sim = simRef.current;
        if (!sim || e.pointerType !== "mouse") return;
        if (!armed) setArmed(true);
        sim.hoverStart(...local(e));
      }}
      onPointerMove={(e) => {
        const sim = simRef.current;
        if (e.pointerType === "mouse" && sim?.hovering) sim.pointerAt(...local(e), true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") simRef.current?.release();
      }}
      onPointerDown={(e) => {
        const sim = simRef.current;
        if (!sim) return;
        if (e.pointerType === "mouse") sim.pressDown();
        else sim.tap(...local(e));
      }}
      onPointerUp={(e) => {
        if (e.pointerType === "mouse") simRef.current?.pressUp();
      }}
      onFocus={() => simRef.current?.focus(true)}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        simRef.current?.focus(false);
      }}
    >
      {/* Soft contact shadow that grows as the card lifts. */}
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[8%] -bottom-1 h-10 rounded-[50%] bg-black/20 opacity-0 blur-xl will-change-[opacity,transform] dark:bg-black/60"
      />
      <div ref={bodyRef} className="relative h-full">
        <div ref={realRef} className="relative h-full will-change-[opacity]">
          {children}
        </div>
        {copies && (
          <div
            ref={wrapRef}
            aria-hidden="true"
            inert
            className="pointer-events-none absolute inset-0 opacity-0 will-change-[opacity]"
          >
            <ClothCopyContext value={true}>{copies}</ClothCopyContext>
          </div>
        )}
      </div>
    </div>
  );
}
