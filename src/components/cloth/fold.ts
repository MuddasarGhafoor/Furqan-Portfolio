import { advance, type ClothSim, clamp, PERSPECTIVE, paintBody, type SimDom, shadeFor, smooth, Spring } from "./physics";
import { wake } from "./ticker";

/*
 * Paper: a stiff card whose corner folds over like a dog-ear.
 *
 * Two copies of the card do all of it. One is clipped to the near side of a fold line, the other
 * to the far side, and the far one turns about that line in 3D. Clips and turns are transforms
 * only, so the fold is exact and the text stays crisp.
 *
 * The corner nearest the pointer folds up as the pointer comes close, and keeps turning until it
 * lies back over the card showing its coloured underside. A click flicks it. As the card scrolls
 * in, its lower half swings down from a crease, like a folded card being opened.
 */

export type FoldParts = {
  wrap: HTMLElement;
  base: HTMLElement;
  baseCopy: HTMLElement;
  flap: HTMLElement;
  flapCopy: HTMLElement;
  back: HTMLElement;
  shade: HTMLElement;
};

const LIFT = 8;
const n = (x: number) => x.toFixed(4);

export class FoldSim implements ClothSim {
  W = 0;
  H = 0;
  parts: FoldParts | null = null;
  showing = false;

  lift = new Spring(0, 170, 22);
  ty = new Spring(0, 240, 28);
  /** How far the fold line sits in from the corner (px), and how far the flap has turned (radians). */
  reach = new Spring(0, 150, 15);
  turn = new Spring(0, 140, 12);
  /** Entrance: the lower half folded up toward the viewer. */
  open = new Spring(0, 95, 12);
  springs = [this.lift, this.ty, this.reach, this.turn, this.open];

  opacity = 1;
  acc = 0;
  hovering = false;
  pressed = false;
  focused = false;
  visible = false;
  entered = false;
  /** The corner folding now (0 top left, clockwise), and the one the pointer is nearest. */
  corner = 2;
  wanted = 2;
  ptrX = 0;
  ptrY = 0;
  over = false;
  tone = 0;
  /** Seconds left that a tapped corner stays folded back. */
  peek = 0;

  constructor(
    public dom: SimDom,
    public strength: number,
    public sway: number,
  ) {}

  get ready() {
    return this.parts !== null && this.W > 0;
  }

  setSize(w: number, h: number) {
    this.W = w;
    this.H = h;
    this.aim();
    wake(this);
  }

  attach(parts: FoldParts | null) {
    if (this.parts && this.parts.wrap !== parts?.wrap) this.parts.wrap.style.opacity = "0";
    if (parts) parts.wrap.style.opacity = "0";
    this.dom.real.style.opacity = "";
    this.parts = parts;
    this.showing = false;
    this.over = false;
    this.tone = 0;
    wake(this);
  }

  substep(h: number) {
    for (const s of this.springs) s.step(h);
    if (this.opacity < 1) this.opacity = Math.min(1, this.opacity + h / 0.3);
    if (this.peek > 0) {
      this.peek -= h;
      if (this.peek <= 0) {
        this.peek = 0;
        this.aim();
      }
    }
    // Switch corners only once the old one has folded back down.
    if (this.wanted !== this.corner && this.reach.x < 1) {
      this.corner = this.wanted;
      this.aim();
    }
    if (this.reach.x < 0) this.reach.x = 0;
  }

  step(dt: number) {
    advance(this, dt);
    const moving =
      this.opacity < 1 ||
      this.peek > 0 ||
      this.wanted !== this.corner ||
      !this.springs.every((s, i) => s.settled(i < 3 ? 0.05 : 0.0008));
    this.render();
    return moving;
  }

  /** The corner nearest the pointer, and how far away it is. */
  nearest() {
    const { W, H } = this;
    const corners = [
      [0, 0],
      [W, 0],
      [W, H],
      [0, H],
    ];
    let best = 0;
    let bestD = Infinity;
    corners.forEach(([cx, cy], c) => {
      const d = Math.hypot(this.ptrX - cx, this.ptrY - cy);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    });
    return [best, bestD] as const;
  }

  /** Where the fold should go: the nearest corner, folding further the closer the pointer is. */
  aim() {
    const { W, H } = this;
    if (!W || !H) return;
    const [best, bestD] = this.nearest();
    const active = this.hovering && !this.focused;
    if (active) this.wanted = best;
    const peeking = this.peek > 0 && !active;
    const close = peeking ? 0.75 : smooth(clamp((1 - bestD / (0.5 * Math.hypot(W, H))) / 0.75, 0, 1));
    const side = Math.min(W, H);
    const mine = (active || peeking) && this.wanted === this.corner;
    this.reach.target = mine ? side * (0.12 + 0.2 * close) * Math.min(1.3, this.strength) : 0;
    // Near the corner it turns past upright and lies back over the card.
    this.turn.target = mine ? 0.55 + 1.95 * close : 0;
  }

  hoverStart(x: number, y: number) {
    this.hovering = true;
    if (!this.focused) this.lift.target = LIFT * this.strength;
    this.pointerAt(x, y);
  }

  pointerAt(x: number, y: number) {
    this.ptrX = x;
    this.ptrY = y;
    this.aim();
    wake(this);
  }

  pressDown() {
    this.pressed = true;
    this.turn.v += 6;
    wake(this);
  }

  pressUp() {
    this.pressed = false;
  }

  release() {
    this.hovering = false;
    this.pressed = false;
    this.lift.target = 0;
    this.aim();
    wake(this);
  }

  tap(x: number, y: number) {
    this.ptrX = x;
    this.ptrY = y;
    // A tap folds the nearest corner back for a moment (on touch it is the only way to see it), then lets it fall.
    if (this.reach.x < 1) this.corner = this.wanted = this.nearest()[0];
    this.peek = 0.9;
    this.turn.v += 6;
    this.aim();
    wake(this);
  }

  focus(on: boolean) {
    this.focused = on;
    if (on) this.lift.target = 0;
    this.aim();
    wake(this);
  }

  flutter(velocity: number) {
    if (!this.visible || !this.ready || this.hovering) return;
    const push = Math.abs(clamp(velocity, -2500, 2500) * 0.02 * this.sway);
    if (push < 2) return;
    // The trailing corner lifts in the draught, then drops back.
    if (this.reach.x < 1) this.corner = this.wanted = velocity > 0 ? 2 : 1;
    this.reach.v += push * 1.2;
    this.turn.v += push * 0.03;
    wake(this);
  }

  enter() {
    this.entered = true;
    this.opacity = 0;
    this.ty.set(30);
    if (this.ready) this.open.set(1.3);
    wake(this);
  }

  render() {
    const { dom, W, H } = this;
    paintBody(dom, this.ty.x, this.opacity, this.lift.x / Math.max(1, LIFT * this.strength));
    const parts = this.parts;
    if (!parts || !W) return;

    const opening = Math.abs(this.open.x) > 0.0015;
    const folding = this.reach.x > 0.5;
    const show = (opening || folding || Math.abs(this.lift.x) > 0.05) && !this.focused;
    if (show !== this.showing) {
      parts.wrap.style.opacity = show ? "1" : "0";
      dom.real.style.opacity = show ? "0" : "";
      this.showing = show;
    }
    if (!show) return;

    parts.wrap.style.transform = `perspective(${PERSPECTIVE}px) translate3d(0,0,${this.lift.x.toFixed(2)}px)`;

    // The fold line: a point on it (q) and its outward normal (nx, ny), and how far the flap has turned.
    let nx = 0;
    let ny = 1;
    let qx = W / 2;
    let qy = H / 2;
    let theta = 0;
    if (opening) {
      theta = this.open.x;
    } else if (folding) {
      const right = this.corner === 1 || this.corner === 2;
      const bottom = this.corner >= 2;
      nx = (right ? 1 : -1) * Math.SQRT1_2;
      ny = (bottom ? 1 : -1) * Math.SQRT1_2;
      qx = (right ? W : 0) - this.reach.x * nx;
      qy = (bottom ? H : 0) - this.reach.x * ny;
      // Never past flat on the card: a flap can't go through the page.
      theta = clamp(this.turn.x, 0, Math.PI - 0.06);
    } else {
      // Nothing folded: the line sits well below the card, so the base shows all of it.
      qy = H * 3;
    }

    const big = 2 * (W + H);
    const ux = -ny;
    const uy = nx;
    // The base: everything on the inner side of the line, the copy held still inside its clip.
    const bx = qx - (ux * big) / 2;
    const by = qy - (uy * big) / 2;
    parts.base.style.transform = `matrix(${n(ux)},${n(uy)},${n(-nx)},${n(-ny)},${n(bx)},${n(by)})`;
    parts.baseCopy.style.transform = `matrix(${n(ux)},${n(-nx)},${n(uy)},${n(-ny)},${n(-(ux * bx + uy * by))},${n(nx * bx + ny * by)})`;
    // The flap: the outer side, turned about the line toward the viewer.
    const fx = qx + (ux * big) / 2;
    const fy = qy + (uy * big) / 2;
    parts.flap.style.transform =
      `matrix3d(${n(-ux)},${n(-uy)},0,0,${n(nx)},${n(ny)},0,0,0,0,1,0,${n(fx)},${n(fy)},0,1) rotateX(${theta.toFixed(4)}rad)`;
    parts.flapCopy.style.transform = `matrix(${n(-ux)},${n(nx)},${n(-uy)},${n(ny)},${n(ux * fx + uy * fy)},${n(-(nx * fx + ny * fy))})`;

    // Past upright, the underside faces the viewer.
    const over = theta > Math.PI / 2;
    if (over !== this.over) {
      parts.back.style.opacity = over ? "1" : "0";
      this.over = over;
    }
    // Light the flap by the way its visible side faces.
    const s = Math.sin(theta);
    const c = Math.cos(theta);
    const sign = over ? -1 : 1;
    const shade = shadeFor(sign * -s * nx, sign * -s * ny, sign * c);
    const want = shade > 0 ? 1 : -1;
    if (want !== this.tone) {
      parts.shade.style.backgroundColor = want > 0 ? "#000" : "#fff";
      this.tone = want;
    }
    parts.shade.style.opacity = Math.abs(shade).toFixed(3);
  }
}
