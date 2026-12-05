"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { onScrollVelocity, prefersReducedMotion } from "./ticker";

/*
 * The hero piece: a printed cotton banner pegged to a line, simulated as real cloth in WebGL.
 *
 * - The print is drawn on a 2D canvas, which is shown flat right away (and stays as the only
 *   version with "reduce motion" or without WebGL).
 * - three.js loads after the page is interactive, takes that canvas as the cloth's texture, and
 *   fades in on top: a Verlet cloth hanging from five pegs, moved by a light breeze, pushed by the
 *   pointer and lifted by fast scrolling. A small custom shader shades the folds.
 * - It only runs while on screen and the tab is visible.
 */

export type BannerPrint = {
  /** Two short lines at the top corners. */
  top: [string, string];
  /** The big printed words, one per line. */
  big: [string, string];
  /** Two lines along the bottom edge. */
  bottom: [string, string];
  /** A small "care label" line under them. */
  label: string;
};

/** Cloth width / height. */
const ASPECT = 1.3;
const TEX_W = 2048;
const TEX_H = Math.round(TEX_W / ASPECT);
const CLOTH_W = 10;
const CLOTH_H = CLOTH_W / ASPECT;
/** The cloth sits 4% in from the sides and 7% down from the top of its box (the flat print matches). */
const SIDE = 0.04;
const TOP = 0.07;

function palette(dark: boolean) {
  return dark
    ? { fabric: "#ebe5d7", ink: "#222d6c", soft: "#6c74a6", stitch: "rgba(34,45,108,0.42)", grain: "#000000", peg: "#d9d2c2", line: "#59608a" }
    : { fabric: "#2f3d8e", ink: "#f2eee4", soft: "#a5afe0", stitch: "rgba(242,238,228,0.5)", grain: "#ffffff", peg: "#1c2149", line: "#9a937f" };
}

function cssFont(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

/** Paints the banner's print. Text sizes are in texture pixels (2048 wide). */
function drawPrint(canvas: HTMLCanvasElement, print: BannerPrint, dark: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const c = palette(dark);
  const display = cssFont("--font-display", "system-ui, sans-serif");
  const sans = cssFont("--font-geist-sans", "system-ui, sans-serif");
  const W = TEX_W;
  const H = TEX_H;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = c.fabric;
  ctx.fillRect(0, 0, W, H);

  // The weave: fine threads both ways, plus a few slubs, so it reads as cotton up close.
  ctx.fillStyle = c.grain;
  ctx.globalAlpha = 0.045;
  for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 1.5);
  ctx.globalAlpha = 0.03;
  for (let x = 0; x < W; x += 6) ctx.fillRect(x, 0, 1.5, H);
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.globalAlpha = 0.07;
  for (let i = 0; i < 1500; i++) ctx.fillRect(rand() * W, rand() * H, 6 + rand() * 34, 2);
  ctx.globalAlpha = 1;

  // Stitched hem.
  ctx.strokeStyle = c.stitch;
  ctx.lineWidth = 4;
  ctx.setLineDash([22, 14]);
  ctx.strokeRect(46, 46, W - 92, H - 92);
  ctx.setLineDash([]);

  const spacing = (value: string) => {
    if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = value;
  };

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = c.soft;
  ctx.font = `600 46px ${sans}`;
  spacing("5px");
  ctx.textAlign = "left";
  ctx.fillText(print.top[0].toUpperCase(), 124, 176);
  ctx.textAlign = "right";
  ctx.fillText(print.top[1].toUpperCase(), W - 124, 176);

  ctx.fillStyle = c.ink;
  ctx.textAlign = "left";
  ctx.font = `800 440px ${display}`;
  spacing("-18px");
  ctx.fillText(print.big[0], 100, 640);
  ctx.fillText(print.big[1], 100, 1062);

  ctx.fillStyle = c.soft;
  ctx.fillRect(124, H - 300, W - 248, 4);

  ctx.fillStyle = c.ink;
  ctx.font = `600 66px ${display}`;
  spacing("-1px");
  ctx.fillText(print.bottom[0], 124, H - 196);
  ctx.textAlign = "right";
  ctx.fillText(print.bottom[1], W - 124, H - 196);

  ctx.fillStyle = c.soft;
  ctx.textAlign = "left";
  ctx.font = `500 40px ${sans}`;
  spacing("1px");
  ctx.fillText(print.label, 124, H - 126);
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Flat-facing cloth comes out at the print's own colors; folds turning away darken, folds facing
// the light (top left) brighten a little, and the back of the fabric is a shade darker.
const fragmentShader = /* glsl */ `
  uniform sampler2D map;
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vec3 n = normalize(vNormal);
    float back = 1.0;
    if (!gl_FrontFacing) { n = -n; back = 0.82; }
    float light = dot(n, normalize(vec3(-0.35, 0.55, 0.75)));
    float shade = (0.77 + 0.3 * light) * back;
    vec4 color = texture2D(map, vUv);
    gl_FragColor = vec4(color.rgb * shade, 1.0);
  }
`;

export function ClothBanner({ print, className }: { print: BannerPrint; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const flatRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const flat = flatRef.current;
    const glCanvas = glRef.current;
    if (!wrap || !flat || !glCanvas) return;

    let disposed = false;
    let cleanupGl: (() => void) | null = null;
    let onTheme: (() => void) | null = null;
    const isDark = () => document.documentElement.classList.contains("dark");
    const display = cssFont("--font-display", "sans-serif");

    // Draw the print as soon as the display font is ready.
    const paint = () => drawPrint(flat, print, isDark());
    document.fonts
      .load(`800 100px ${display}`)
      .catch(() => undefined)
      .then(() => {
        if (disposed) return;
        paint();
        flat.style.opacity = "1";
        if (!prefersReducedMotion()) startCloth();
      });

    const themeWatch = new MutationObserver(() => {
      paint();
      onTheme?.();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    async function startCloth() {
      const THREE = await import("three");
      if (disposed || !wrap || !flat || !glCanvas) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return; // No WebGL: the flat print stays.
      }
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const small = window.matchMedia("(max-width: 767px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4;
      const segX = small ? 24 : 36;
      const segY = small ? 18 : 28;
      const cols = segX + 1;
      const rows = segY + 1;
      const iterations = small ? 3 : 4;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);

      const geometry = new THREE.PlaneGeometry(CLOTH_W, CLOTH_H, segX, segY);
      const texture = new THREE.CanvasTexture(flat);
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      const material = new THREE.ShaderMaterial({
        uniforms: { map: { value: texture } },
        vertexShader,
        fragmentShader,
        side: THREE.DoubleSide,
      });
      const cloth = new THREE.Mesh(geometry, material);
      scene.add(cloth);

      // The line and the pegs.
      const colors = palette(isDark());
      const pegMaterial = new THREE.MeshBasicMaterial({ color: colors.peg });
      const lineMaterial = new THREE.MeshBasicMaterial({ color: colors.line });
      const line = new THREE.Mesh(new THREE.BoxGeometry(1, 0.026, 0.01), lineMaterial);
      line.position.set(0, CLOTH_H / 2 + 0.1, -0.02);
      scene.add(line);
      const pegColumns = [0, segX / 4, segX / 2, (3 * segX) / 4, segX];
      const pegGeometry = new THREE.BoxGeometry(0.17, 0.46, 0.12);
      for (const col of pegColumns) {
        const peg = new THREE.Mesh(pegGeometry, pegMaterial);
        peg.position.set(-CLOTH_W / 2 + (col / segX) * CLOTH_W, CLOTH_H / 2 + 0.04, 0.08);
        scene.add(peg);
      }
      onTheme = () => {
        const next = palette(isDark());
        pegMaterial.color.set(next.peg);
        lineMaterial.color.set(next.line);
        texture.needsUpdate = true;
      };

      // Verlet cloth. Particles share the geometry's own position buffer (row by row from the top).
      const pos = geometry.attributes.position.array as Float32Array;
      const prev = new Float32Array(pos);
      const pinned = new Uint8Array(cols * rows);
      for (const col of pegColumns) pinned[col] = 1;

      const dx = CLOTH_W / segX;
      const dy = CLOTH_H / segY;
      const links: number[] = [];
      const rest: number[] = [];
      const link = (a: number, b: number, length: number) => {
        links.push(a, b);
        rest.push(length);
      };
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (c < segX) link(i, i + 1, dx);
          if (r < segY) link(i, i + cols, dy);
          if (c < segX && r < segY) {
            const diagonal = Math.hypot(dx, dy);
            link(i, i + cols + 1, diagonal);
            link(i + 1, i + cols, diagonal);
          }
        }
      }
      const linkArray = new Uint32Array(links);
      const restArray = new Float32Array(rest);

      // Framing: the cloth's width fills 92% of the box, its top edge 7% down.
      let viewH = 1;
      const frame = () => {
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const viewW = CLOTH_W / (1 - SIDE * 2);
        viewH = viewW / camera.aspect;
        const distance = viewH / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        camera.position.set(0, CLOTH_H / 2 - (0.5 - TOP) * viewH, distance);
        camera.updateProjectionMatrix();
        line.scale.x = viewW * 1.2;
      };
      frame();
      const resize = new ResizeObserver(frame);
      resize.observe(wrap);

      // The pointer, projected onto the cloth's plane, with its speed.
      const pointer = { x: 0, y: 0, vx: 0, vy: 0, inside: false, t: 0 };
      const ndc = new THREE.Vector3();
      const toPlane = (clientX: number, clientY: number) => {
        const rect = wrap.getBoundingClientRect();
        ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1, 0.5);
        ndc.unproject(camera).sub(camera.position).normalize();
        const t = -camera.position.z / ndc.z;
        return { x: camera.position.x + ndc.x * t, y: camera.position.y + ndc.y * t };
      };
      const onMove = (e: PointerEvent) => {
        const p = toPlane(e.clientX, e.clientY);
        const now = performance.now();
        const elapsed = Math.max(8, now - pointer.t) / 1000;
        if (pointer.inside) {
          pointer.vx = pointer.vx * 0.5 + ((p.x - pointer.x) / elapsed) * 0.5;
          pointer.vy = pointer.vy * 0.5 + ((p.y - pointer.y) / elapsed) * 0.5;
        }
        pointer.x = p.x;
        pointer.y = p.y;
        pointer.t = now;
        pointer.inside = true;
      };
      const onLeave = () => {
        pointer.inside = false;
      };
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);

      let scrollWind = 0;
      const unsubscribe = onScrollVelocity((velocity) => {
        scrollWind = Math.max(-3, Math.min(3, velocity / 900));
      });

      const DT = 1 / 60;
      const gravity = -14;
      const damping = 0.985;
      const radius = 1.7;
      let time = 0;

      const simulate = () => {
        time += DT;
        const speed = Math.hypot(pointer.vx, pointer.vy);
        const dt2 = DT * DT;
        for (let i = 0; i < cols * rows; i++) {
          if (pinned[i]) continue;
          const k = i * 3;
          const x = pos[k];
          const y = pos[k + 1];
          const z = pos[k + 2];
          const row = Math.floor(i / cols) / segY;
          // A slow, uneven breeze, stronger toward the free bottom edge.
          let az = (2 + 1.7 * Math.sin(time * 0.8 + x * 0.35) * Math.cos(time * 0.55 + y * 0.6)) * (0.35 + 0.65 * row);
          let ax = 0.6 * Math.sin(time * 0.45 + y * 0.3);
          let ay = gravity;
          if (pointer.inside) {
            const ddx = x - pointer.x;
            const ddy = y - pointer.y;
            const d2 = ddx * ddx + ddy * ddy;
            if (d2 < radius * radius) {
              // The hand brushes the cloth: it gives way and gets dragged along with the motion.
              const f = 1 - d2 / (radius * radius);
              ax += pointer.vx * 1.1 * f;
              ay += pointer.vy * 1.1 * f;
              az -= (speed * 1.6 + 3) * f;
            }
          }
          // Scrolling fast lifts the hem, as if the banner were caught by the draft.
          ay += scrollWind * 9 * row;
          az -= Math.abs(scrollWind) * 5 * row;

          const vx = (x - prev[k]) * damping;
          const vy = (y - prev[k + 1]) * damping;
          const vz = (z - prev[k + 2]) * damping;
          prev[k] = x;
          prev[k + 1] = y;
          prev[k + 2] = z;
          pos[k] = x + vx + ax * dt2;
          pos[k + 1] = y + vy + ay * dt2;
          pos[k + 2] = z + vz + az * dt2;
        }
        for (let it = 0; it < iterations; it++) {
          for (let l = 0; l < restArray.length; l++) {
            const a = linkArray[l * 2];
            const b = linkArray[l * 2 + 1];
            const wa = pinned[a] ? 0 : 1;
            const wb = pinned[b] ? 0 : 1;
            const sum = wa + wb;
            if (!sum) continue;
            const ka = a * 3;
            const kb = b * 3;
            const ex = pos[kb] - pos[ka];
            const ey = pos[kb + 1] - pos[ka + 1];
            const ez = pos[kb + 2] - pos[ka + 2];
            const d = Math.sqrt(ex * ex + ey * ey + ez * ez) || 1e-6;
            const corr = (d - restArray[l]) / d / sum;
            pos[ka] += ex * corr * wa;
            pos[ka + 1] += ey * corr * wa;
            pos[ka + 2] += ez * corr * wa;
            pos[kb] -= ex * corr * wb;
            pos[kb + 1] -= ey * corr * wb;
            pos[kb + 2] -= ez * corr * wb;
          }
        }
        pointer.vx *= 0.9;
        pointer.vy *= 0.9;
        scrollWind *= 0.9;
      };

      let raf = 0;
      let last = 0;
      let acc = 0;
      let inView = true;
      let revealed = false;
      const tick = (now: number) => {
        raf = 0;
        if (!inView || document.hidden) return;
        acc += Math.min(0.1, (now - last) / 1000 || DT);
        last = now;
        let steps = 0;
        while (acc >= DT && steps < 3) {
          simulate();
          acc -= DT;
          steps++;
        }
        if (steps === 3) acc = 0;
        geometry.attributes.position.needsUpdate = true;
        geometry.computeVertexNormals();
        renderer.render(scene, camera);
        if (!revealed) {
          revealed = true;
          glCanvas.style.opacity = "1";
          flat.style.opacity = "0";
        }
        raf = requestAnimationFrame(tick);
      };
      const start = () => {
        if (!raf && inView && !document.hidden) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        }
      };
      const view = new IntersectionObserver((entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        start();
      });
      view.observe(wrap);
      const onVisibility = () => start();
      document.addEventListener("visibilitychange", onVisibility);
      start();

      cleanupGl = () => {
        cancelAnimationFrame(raf);
        view.disconnect();
        resize.disconnect();
        unsubscribe();
        document.removeEventListener("visibilitychange", onVisibility);
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerleave", onLeave);
        geometry.dispose();
        pegGeometry.dispose();
        line.geometry.dispose();
        material.dispose();
        pegMaterial.dispose();
        lineMaterial.dispose();
        texture.dispose();
        renderer.dispose();
      };
    }

    return () => {
      disposed = true;
      themeWatch.disconnect();
      cleanupGl?.();
    };
  }, [print]);

  return (
    <div ref={wrapRef} aria-hidden="true" className={cn("relative aspect-[20/17] w-full select-none", className)}>
      {/* The flat print: shown first, and kept when the 3D cloth can't or shouldn't run. */}
      <canvas
        ref={flatRef}
        width={TEX_W}
        height={TEX_H}
        className="absolute top-[7%] left-[4%] w-[92%] opacity-0 transition-opacity duration-300"
        style={{ aspectRatio: ASPECT }}
      />
      <canvas ref={glRef} className="absolute inset-0 size-full opacity-0 transition-opacity duration-300" />
    </div>
  );
}
