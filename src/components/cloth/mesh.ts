import { advance, type ClothSim, clamp, DEG, PERSPECTIVE, paintBody, type SimDom, sheenFor, Spring } from "./physics";
import { wake } from "./ticker";

/*
 * The soft cards: a grid of points that can move in all three directions, drawn as tiles (copies
 * of the card) each warped onto the four corners around it.
 *
 * Each tile gets a single `matrix3d` that maps its flat rectangle exactly onto the projected
 * corners, so neighbouring tiles always meet edge to edge: the card bends in two directions at
 * once, like real fabric, while the browser only composites transforms on the GPU. Light is
 * worked out at every point into one tiny light map, and every tile shows its own patch of that
 * map (smoothly stretched), so the light flows across tile edges without a seam.
 *
 *   pillow   soft and padded. It swells toward you under the pointer, like a lens, sinks when
 *            pressed, and sends a ring outward when the click lets go. Drops onto the page.
 *   silk     a thin sheet lying flat. It never tilts: moving the pointer pushes a soft swell
 *            ahead of it that runs on across the sheet, a click drops a ring of ripples, and
 *            it settles onto the page with a wave rolling down it.
 *   hanging  hangs from a pin at the top. It turns away from the pointer, swings and twists
 *            when brushed or when the page moves.
 *   flag     a wide slab that waves in a breeze while the pointer is over it.
 */

export type MeshMaterial = "pillow" | "silk" | "hanging" | "flag";

type Config = {
  /** How fast ripples travel, how firmly the surface returns flat, and how fast motion dies away. */
  tension: number;
  stiffness: number;
  damping: number;
  /** How far the card rises toward the viewer on hover, px. */
  lift: number;
  /** Largest tilt toward the pointer, degrees. Kept small: the surface does the moving. */
  tilt: number;
  /** Strength of the pointer's push into (or pull out of) the surface, px. */
  depth: number;
  /** Width of the pointer's influence, as a share of the card's size. */
  reach: number;
  /** Preferred tile size in px, and the most tiles a card is cut into. */
  tile: number;
  maxTiles: number;
};

export const MESH: Record<MeshMaterial, Config> = {
  pillow: { tension: 300, stiffness: 55, damping: 7, lift: 14, tilt: 2, depth: 40, reach: 0.28, tile: 95, maxTiles: 20 },
  // Slow, light and loosely held, so ripples are slow enough to watch and travel the whole sheet.
  silk: { tension: 80, stiffness: 14, damping: 2.6, lift: 4, tilt: 0, depth: 24, reach: 0.2, tile: 62, maxTiles: 30 },
  hanging: { tension: 260, stiffness: 40, damping: 4.5, lift: 6, tilt: 0, depth: 10, reach: 0.25, tile: 60, maxTiles: 12 },
  flag: { tension: 500, stiffness: 30, damping: 3.5, lift: 0, tilt: 1.2, depth: 9, reach: 0.18, tile: 140, maxTiles: 24 },
};

/** Columns and rows of tiles for a card of this size: close to the preferred size, within the budget. */
export function gridFor(w: number, h: number, tile: number, max: number): [number, number] {
  if (w <= 0 || h <= 0) return [0, 0];
  let c = Math.max(2, Math.round(w / tile));
  let r = Math.max(2, Math.round(h / tile));
  // Over budget: take a line from whichever direction is cut finer.
  while (c * r > max && (c > 2 || r > 2)) {
    if ((c / w >= r / h && c > 2) || r <= 2) c--;
    else r--;
  }
  return [c, r];
}

const f = (x: number, d: number) => x.toFixed(d);

/** The 2D projective transform that maps a `w`×`h` rectangle onto the quad p0 p1 p2 p3 (clockwise from top left). */
function warp(x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, x3: number, y3: number, w: number, h: number) {
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  if (Math.abs(det) < 1e-9) return null;
  const g = (dx3 * dy2 - dx2 * dy3) / det;
  const k = (dx1 * dy3 - dx3 * dy1) / det;
  // A corner would land behind the viewer: keep the last good shape instead.
  if (1 + g <= 0.05 || 1 + k <= 0.05 || 1 + g + k <= 0.05) return null;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + k * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + k * y3;
  return `matrix3d(${f(a / w, 6)},${f(d / w, 6)},0,${f(g / w, 9)},${f(b / h, 6)},${f(e / h, 6)},0,${f(k / h, 9)},0,0,1,0,${f(x0, 3)},${f(y0, 3)},0,1)`;
}

/**
 * How the cloth catches the light, per theme: the colour and strongest opacity laid over a fold
 * turned away from the light, and over one turned toward it. Never a dark shadow inside the card:
 * folds pick up a faint indigo, like dyed cotton, and lit ones a soft satin sheen.
 */
type Sheen = { away: readonly [number, number, number, number]; toward: readonly [number, number, number, number] };
const SHEEN: { light: Sheen; dark: Sheen } = {
  // The brand indigo (oklch 0.47 0.17 268), very faint. White barely shows on the pale card itself,
  // but gives pictures and darker panels inside it a soft gloss.
  light: { away: [51, 79, 184, 0.09], toward: [255, 255, 255, 0.22] },
  // On the dark card the sheen does the work; the far side of a fold stays as it is.
  dark: { away: [0, 0, 0, 0], toward: [255, 255, 255, 0.1] },
};

/** Pixels across each tile's light canvas: light changes slowly, so a few are plenty once stretched. */
export const LIGHT_RES = 12;
/**
 * Each light canvas also covers one of its pixels past its area on every side, and that margin is
 * cut off. A stretched canvas fades out across its outermost pixel; this keeps that fade out of
 * sight at the card's edges.
 */
export const LIGHT_PAD = 1 / (LIGHT_RES - 2);

/**
 * How far a tile's light patch reaches into its neighbours (left, right, top, bottom, as a share of
 * the tile): halfway into each, and not at all past the card's own edges.
 */
export function lightReach(i: number, j: number, cols: number, rows: number) {
  return [i > 0 ? 0.5 : 0, i < cols - 1 ? 0.5 : 0, j > 0 ? 0.5 : 0, j < rows - 1 ? 0.5 : 0] as const;
}

/**
 * The copies of the card (tiles, which overlap their neighbours by a pixel so no gap shows), and
 * above all of them the light (one patch per tile, fading out into its neighbours; see ClothCard).
 */
export type MeshParts = { wrap: HTMLElement; tiles: HTMLElement[]; lights: HTMLElement[]; shades: HTMLCanvasElement[] };

export class MeshSim implements ClothSim {
  readonly c: Config;
  readonly nx: number;
  /** Height of each grid point off the card, and its speed. */
  readonly w: Float32Array;
  readonly v: Float32Array;
  /** How much each point feels the pointer's steady push (a soft round falloff). */
  readonly field: Float32Array;
  /** Each point in 3D, on screen, and its light. */
  readonly X: Float32Array;
  readonly Y: Float32Array;
  readonly Z: Float32Array;
  readonly PX: Float32Array;
  readonly PY: Float32Array;
  readonly S: Float32Array;
  /** What was last written to each tile's corners, and the light last drawn, to skip work that hasn't changed. */
  readonly drawn: Float32Array;
  readonly litS: Float32Array;
  litSheen: Sheen | null = null;
  /** The part of the light map each tile's light canvas shows (x, y, width, height, in map pixels). */
  readonly lightSrc: Float32Array;
  /** The light map: one pixel per grid point. */
  map: HTMLCanvasElement | null = null;
  mapCtx: CanvasRenderingContext2D | null = null;
  mapData: ImageData | null = null;
  lightCtx: (CanvasRenderingContext2D | null)[] = [];
  W = 0;
  H = 0;
  parts: MeshParts | null = null;
  showing = false;

  lift = new Spring(0, 170, 22);
  rx = new Spring(0, 170, 22);
  ry = new Spring(0, 170, 22);
  // Loose springs, so hanging pieces swing and twist a few times before they settle.
  rz = new Spring(0, 55, 3.4);
  twist = new Spring(0, 42, 4);
  ty = new Spring(0, 240, 28);
  press = new Spring(0, 70, 13);
  wind = new Spring(0, 14, 6);
  readonly springs: Spring[];

  phase = 0;
  opacity = 1;
  acc = 0;
  hovering = false;
  pressed = false;
  focused = false;
  visible = false;
  entered = false;
  ptrX = 0;
  ptrY = 0;

  constructor(
    public dom: SimDom,
    public material: MeshMaterial,
    public cols: number,
    public rows: number,
    public strength: number,
    public sway: number,
  ) {
    this.c = MESH[material];
    this.nx = cols + 1;
    const n = (cols + 1) * (rows + 1);
    this.w = new Float32Array(n);
    this.v = new Float32Array(n);
    this.field = new Float32Array(n);
    this.X = new Float32Array(n);
    this.Y = new Float32Array(n);
    this.Z = new Float32Array(n);
    this.PX = new Float32Array(n);
    this.PY = new Float32Array(n);
    this.S = new Float32Array(n);
    this.drawn = new Float32Array(cols * rows * 8).fill(Number.NaN);
    this.litS = new Float32Array(n).fill(Number.NaN);
    // Map pixel centres sit on the grid points; each canvas covers its patch and reach, plus the
    // hidden margin, so it blends exactly between the grid points under it.
    this.lightSrc = new Float32Array(cols * rows * 4);
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const [l, r, top, bottom] = lightReach(i, j, cols, rows);
        const w = 1 + l + r;
        const h = 1 + top + bottom;
        const q = (j * cols + i) * 4;
        this.lightSrc[q] = i - l + 0.5 - w * LIGHT_PAD;
        this.lightSrc[q + 1] = j - top + 0.5 - h * LIGHT_PAD;
        this.lightSrc[q + 2] = w * (1 + 2 * LIGHT_PAD);
        this.lightSrc[q + 3] = h * (1 + 2 * LIGHT_PAD);
      }
    }
    this.springs =[this.lift, this.rx, this.ry, this.rz, this.twist, this.ty, this.press, this.wind];
  }

  get depth() {
    return this.c.depth * this.strength;
  }

  get ready() {
    const n = this.cols * this.rows;
    return this.parts !== null && this.parts.tiles.length === n && this.parts.lights.length === n && this.W > 0;
  }

  setSize(w: number, h: number) {
    this.W = w;
    this.H = h;
    this.drawn.fill(Number.NaN);
    this.aim();
    wake(this);
  }

  attach(parts: MeshParts | null) {
    // Start from the plain card, whatever was showing before.
    if (this.parts && this.parts.wrap !== parts?.wrap) this.parts.wrap.style.opacity = "0";
    if (parts) parts.wrap.style.opacity = "0";
    this.dom.real.style.opacity = "";
    this.parts = parts;
    this.showing = false;
    this.drawn.fill(Number.NaN);
    this.litS.fill(Number.NaN);
    this.litSheen = null;
    if (parts) {
      if (!this.map) {
        this.map = document.createElement("canvas");
        this.map.width = this.cols + 1;
        this.map.height = this.rows + 1;
        this.mapCtx = this.map.getContext("2d");
        this.mapData = this.mapCtx?.createImageData(this.cols + 1, this.rows + 1) ?? null;
      }
      this.lightCtx = parts.shades.map((c) => {
        const ctx = c.getContext("2d");
        if (ctx) ctx.imageSmoothingEnabled = true;
        return ctx;
      });
    }
    // Hanging pieces settle onto their pin once they can move.
    if (parts && this.material === "hanging" && !this.entered) this.swingIn();
    wake(this);
  }

  /* ---------------------------------------------------------------- physics */

  substep(h: number) {
    for (const s of this.springs) s.step(h);
    if (this.opacity < 1) this.opacity = Math.min(1, this.opacity + h / 0.3);
    if (this.wind.x > 0.003 || this.wind.target > 0) this.phase += h;
    if (!this.ready) return;

    const { w, v, field, nx, cols, rows } = this;
    const { tension, stiffness, damping } = this.c;
    // Spacing in units of 100px, so the feel doesn't depend on the card's size.
    const dx = this.W / cols / 100;
    const dy = this.H / rows / 100;
    const ix = 1 / (dx * dx);
    const iy = 1 / (dy * dy);
    const push = stiffness * this.depth * this.press.x;
    const pinTop = this.material === "hanging";

    for (let j = pinTop ? 1 : 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const k = j * nx + i;
        const c = w[k];
        const l = i > 0 ? w[k - 1] : c;
        const r = i < cols ? w[k + 1] : c;
        const u = j > 0 ? w[k - nx] : c;
        const d = j < rows ? w[k + nx] : c;
        const a = tension * ((l + r - 2 * c) * ix + (u + d - 2 * c) * iy) - stiffness * c - damping * v[k] + push * field[k];
        v[k] += a * h;
      }
    }
    const limit = this.depth * 4;
    for (let k = 0; k < w.length; k++) w[k] = clamp(w[k] + v[k] * h, -limit, limit);
    if (pinTop) {
      for (let i = 0; i <= cols; i++) {
        w[i] = 0;
        v[i] = 0;
      }
    }
  }

  step(dt: number) {
    advance(this, dt);
    const moving = this.moving();
    this.render();
    return moving;
  }

  moving() {
    if (this.opacity < 1 || this.wind.target > 0 || this.wind.x > 0.003) return true;
    let maxV = 0;
    for (let k = 0; k < this.v.length; k++) maxV = Math.max(maxV, Math.abs(this.v[k]));
    if (maxV > 0.5) return true;
    return !(
      this.lift.settled(0.05) &&
      this.ty.settled(0.05) &&
      this.rx.settled(0.01) &&
      this.ry.settled(0.01) &&
      this.rz.settled(0.01) &&
      this.twist.settled(0.0008) &&
      this.press.settled(0.002)
    );
  }

  /** A soft round push into the surface around the pointer: negative `amount` pulls it out. */
  kick(amount: number, reach: number) {
    if (!this.ready) return;
    const { cols, rows, nx } = this;
    const tw = this.W / cols;
    const th = this.H / rows;
    const s = reach * Math.sqrt(this.W * this.H);
    const inv = 1 / (2 * s * s);
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const ddx = i * tw - this.ptrX;
        const ddy = j * th - this.ptrY;
        this.v[j * nx + i] -= amount * Math.exp(-(ddx * ddx + ddy * ddy) * inv);
      }
    }
  }

  /**
   * A push along the direction (dirX, dirY): the surface rises just ahead of the pointer and dips
   * just behind it, so the swell travels on in the same direction, like fabric pushed by a finger.
   */
  drag(dirX: number, dirY: number, amount: number, reach: number) {
    if (!this.ready) return;
    const { cols, rows, nx } = this;
    const tw = this.W / cols;
    const th = this.H / rows;
    const s = reach * Math.sqrt(this.W * this.H);
    const inv = 1 / (2 * s * s);
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const ddx = i * tw - this.ptrX;
        const ddy = j * th - this.ptrY;
        const along = (ddx * dirX + ddy * dirY) / s;
        this.v[j * nx + i] += amount * along * Math.exp(-(ddx * ddx + ddy * ddy) * inv);
      }
    }
  }

  /** Recompute the pointer's steady falloff. */
  aim() {
    const { cols, rows, nx, W, H } = this;
    if (!W || !H) return;
    const tw = W / cols;
    const th = H / rows;
    const s = this.c.reach * Math.sqrt(W * H);
    const inv = 1 / (2 * s * s);
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const ddx = i * tw - this.ptrX;
        const ddy = j * th - this.ptrY;
        this.field[j * nx + i] = Math.exp(-(ddx * ddx + ddy * ddy) * inv);
      }
    }
  }

  /* ---------------------------------------------------------------- pointer */

  pressTarget() {
    if (!this.hovering || this.focused) return 0;
    if (this.material === "pillow") return this.pressed ? -1.4 : 1;
    // A fingertip resting lightly on the sheet, pressing in when clicked.
    if (this.material === "silk") return this.pressed ? -1.1 : -0.3;
    if (this.material === "hanging") return -0.4;
    return 0.5;
  }

  hoverStart(x: number, y: number) {
    this.hovering = true;
    if (!this.focused) this.lift.target = this.c.lift * this.strength;
    if (this.material === "flag") this.wind.target = 1;
    this.pointerAt(x, y, false);
  }

  pointerAt(x: number, y: number, moved: boolean) {
    const px = this.ptrX;
    const py = this.ptrY;
    this.ptrX = x;
    this.ptrY = y;
    this.aim();
    this.press.target = this.pressTarget();
    const u = this.W ? x / this.W : 0.5;
    const vv = this.H ? y / this.H : 0.5;
    if (!this.focused) {
      this.rx.target = (0.5 - vv) * this.c.tilt;
      this.ry.target = (u - 0.5) * this.c.tilt;
    }
    if (this.material === "hanging" && this.hovering && !this.focused) this.twist.target = (u - 0.5) * 0.45;
    if (moved) {
      const travel = Math.hypot(x - px, y - py);
      const d = this.depth;
      if (this.material === "pillow") {
        // A small wake trails the pointer across the padding.
        this.kick(Math.min(d * 8, travel * d * 0.35), 0.12);
      } else if (this.material === "silk") {
        // The swell runs ahead of the pointer and on across the sheet.
        if (travel > 0.5) this.drag((x - px) / travel, (y - py) / travel, Math.min(d * 9, travel * d * 0.7), 0.2);
      } else if (this.material === "hanging") {
        this.kick(Math.min(d * 12, travel * d * 0.6), 0.2);
        if (this.W) {
          this.twist.v += ((x - px) / this.W) * 4;
          this.rz.v += ((x - px) / this.W) * 60;
        }
      } else {
        this.kick(Math.min(d * 10, travel * d * 0.5), 0.15);
      }
    }
    wake(this);
  }

  pressDown() {
    this.pressed = true;
    this.press.target = this.pressTarget();
    wake(this);
  }

  pressUp() {
    if (!this.pressed) return;
    this.pressed = false;
    this.press.target = this.pressTarget();
    // Letting go of a pressed cushion sends a ring out from under the pointer.
    if (this.material === "pillow") this.kick(-this.depth * 22, 0.16);
    // Lifting the fingertip off the silk lets the dent spring back as a ring of ripples.
    if (this.material === "silk") this.kick(-this.depth * 22, 0.15);
    wake(this);
  }

  release() {
    this.hovering = false;
    this.pressed = false;
    this.rx.target = 0;
    this.ry.target = 0;
    this.lift.target = 0;
    this.twist.target = 0;
    this.wind.target = 0;
    this.press.target = 0;
    wake(this);
  }

  /** Touch screens: a tap is the only hint, so each material answers with its own gesture. */
  tap(x: number, y: number) {
    this.pointerAt(x, y, false);
    const u = this.W ? x / this.W - 0.5 : 0;
    if (this.material === "pillow") {
      this.kick(this.depth * 26, 0.18);
    } else if (this.material === "silk") {
      // Like a drop on still water: a ring runs out from the finger to the edges and back.
      this.kick(this.depth * 30, 0.15);
    } else if (this.material === "hanging") {
      this.twist.v += u * 5;
      this.rz.v += u * 80;
    } else {
      this.wind.v += 3;
    }
    wake(this);
  }

  focus(on: boolean) {
    // Keyboard focus shows the plain card, so the focus ring stays crisp.
    this.focused = on;
    if (on) {
      this.rx.target = 0;
      this.ry.target = 0;
      this.lift.target = 0;
      this.twist.target = 0;
      this.press.target = 0;
    }
    wake(this);
  }

  /** The page scrolled; `velocity` is in px per second. */
  flutter(velocity: number) {
    if (!this.visible || !this.ready) return;
    const push = clamp(velocity, -2500, 2500) * 0.02 * this.sway;
    if (Math.abs(push) < 1) return;
    const { cols, rows, nx } = this;
    if (this.material === "pillow") {
      // The padding breathes: the middle bobs as the page moves.
      for (let j = 0; j <= rows; j++)
        for (let i = 0; i <= cols; i++) this.v[j * nx + i] += push * 0.5 * Math.sin((Math.PI * i) / cols) * Math.sin((Math.PI * j) / rows);
    } else if (this.material === "silk") {
      // The trailing hem catches the draught and a wave runs up the sheet from it.
      for (let j = 0; j <= rows; j++) {
        const e = push > 0 ? j / rows : 1 - j / rows;
        for (let i = 0; i <= cols; i++) this.v[j * nx + i] += Math.abs(push) * 1.1 * e * e * e;
      }
    } else if (this.material === "hanging") {
      this.rz.v += push * 0.08;
      this.twist.v += push * 0.002;
      for (let j = 1; j <= rows; j++) for (let i = 0; i <= cols; i++) this.v[j * nx + i] += push * 0.6 * (j / rows);
    } else {
      this.wind.v += Math.abs(push) * 0.004;
    }
    wake(this);
  }

  /* ---------------------------------------------------------------- entrances */

  /** Plays as the card first scrolls into view. Each material arrives its own way. */
  enter(index: number) {
    this.entered = true;
    this.opacity = 0;
    this.ty.set(this.material === "hanging" ? 0 : 30);
    if (this.ready) {
      if (this.material === "pillow") {
        // Dropped onto the page: it falls from above, lands domed, and the padding settles.
        const side = index % 2 === 0 ? 1 : -1;
        this.lift.set(60);
        this.rx.set(9);
        this.ry.set(-4 * side);
        const { cols, rows, nx, W, H } = this;
        const s = 0.35 * Math.sqrt(W * H);
        for (let j = 0; j <= rows; j++)
          for (let i = 0; i <= cols; i++) {
            const ddx = (i / cols - 0.5) * W;
            const ddy = (j / rows - 0.5) * H;
            this.w[j * nx + i] = this.depth * 0.8 * (Math.exp(-(ddx * ddx + ddy * ddy) / (2 * s * s)) - 0.35);
          }
      } else if (this.material === "silk") {
        this.drape();
      } else if (this.material === "hanging") {
        this.swingIn();
      } else {
        // Unfurls in a strong gust that dies down.
        this.wind.set(2.4);
      }
    }
    wake(this);
  }

  /**
   * Silk laid onto the page from its top edge: it comes down from just above, and a swell rolls
   * from the top hem to the bottom, bounces off it, and smooths out.
   */
  drape() {
    const { cols, rows, nx, H } = this;
    this.lift.set(26);
    this.rx.set(6);
    // A swell near the top, moving down at the sheet's own wave speed (in px/s, scaled to 100px units).
    const speed = Math.sqrt(this.c.tension);
    const amp = this.depth * 1.1;
    const at = 0.12;
    const width = 0.24;
    for (let j = 0; j <= rows; j++) {
      const y = j / rows;
      const g = Math.exp(-(((y - at) / width) ** 2));
      // Travelling wave w(y - ct): its speed is -c times its slope.
      const slope = (amp * g * (-2 * (y - at))) / (width * width) / (H / 100);
      for (let i = 0; i <= cols; i++) {
        this.w[j * nx + i] = amp * g;
        this.v[j * nx + i] = -speed * slope;
      }
    }
  }

  swingIn() {
    this.entered = true;
    const side = Math.random() > 0.5 ? 1 : -1;
    this.rz.set(11 * side);
    this.twist.set(-0.8 * side);
    wake(this);
  }

  /* ---------------------------------------------------------------- drawing */

  /** Positions every grid point in 3D and on screen. Returns how far the surface is from flat, in px. */
  deform() {
    const { cols, rows, nx, W, H, w, X, Y, Z, PX, PY, material } = this;
    const tw = W / cols;
    const th = H / rows;
    const hang = material === "hanging";
    const pvx = W / 2;
    const pvy = hang ? 0 : H / 2;
    const cz = Math.cos(this.rz.x * DEG);
    const sz = Math.sin(this.rz.x * DEG);
    const cx = Math.cos(this.rx.x * DEG);
    const sx = Math.sin(this.rx.x * DEG);
    const cy = Math.cos(this.ry.x * DEG);
    const sy = Math.sin(this.ry.x * DEG);
    const twist = hang ? this.twist.x : 0;
    const windAmp = material === "flag" ? this.wind.x * this.depth : 0;
    const lift = this.lift.x;
    // A cushion swells under the pointer like a lens: what's beneath grows a little.
    const lens = material === "pillow" ? 0.08 / Math.max(1, this.depth) : 0;
    let most = 0;

    for (let j = 0; j <= rows; j++) {
      const ta = twist * (0.35 + 0.65 * (j / rows));
      const ct = Math.cos(ta);
      const st = Math.sin(ta);
      for (let i = 0; i <= cols; i++) {
        const k = j * nx + i;
        let x = i * tw;
        let y = j * th;
        let z = w[k];

        if (lens) {
          x += (x - this.ptrX) * z * lens;
          y += (y - this.ptrY) * z * lens;
        }

        if (windAmp) {
          const u = i / cols;
          z += windAmp * Math.sin(2 * Math.PI * (1.1 * u - 0.9 * this.phase) + 1.4 * (j / rows)) * (0.35 + 0.65 * u);
        }

        if (twist) {
          const dxx = x - pvx;
          x = pvx + dxx * ct + z * st;
          z = -dxx * st + z * ct;
        }

        // The card as a whole: swing on its pivot, tilt toward the pointer, lift toward the viewer.
        let bx = x - pvx;
        let by = y - pvy;
        let bz = z;
        let t = bx * cz - by * sz;
        by = bx * sz + by * cz;
        bx = t;
        t = by * cx - bz * sx;
        bz = by * sx + bz * cx;
        by = t;
        t = bx * cy + bz * sy;
        bz = -bx * sy + bz * cy;
        bx = t;
        bz += lift;

        const fx = bx + pvx;
        const fy = by + pvy;
        X[k] = fx;
        Y[k] = fy;
        Z[k] = bz;
        const s = PERSPECTIVE / (PERSPECTIVE - Math.min(bz, PERSPECTIVE * 0.8));
        const px = W / 2 + (fx - W / 2) * s;
        const py = H / 2 + (fy - H / 2) * s;
        PX[k] = px;
        PY[k] = py;
        const off = Math.abs(px - i * tw) + Math.abs(py - j * th);
        if (off > most) most = off;
      }
    }

    // How every point faces the light. Silk is glossy, so even its low ripples catch it.
    const gain = material === "silk" ? 1.5 : 1;
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        const k = j * nx + i;
        const l = i > 0 ? k - 1 : k;
        const r = i < cols ? k + 1 : k;
        const u = j > 0 ? k - nx : k;
        const d = j < rows ? k + nx : k;
        const ax = X[r] - X[l];
        const ay = Y[r] - Y[l];
        const az = Z[r] - Z[l];
        const bx = X[d] - X[u];
        const by = Y[d] - Y[u];
        const bz = Z[d] - Z[u];
        const nX = ay * bz - az * by;
        const nY = az * bx - ax * bz;
        const nZ = ax * by - ay * bx;
        const len = Math.hypot(nX, nY, nZ) || 1;
        this.S[k] = sheenFor(nX / len, nY / len, nZ / len, gain);
      }
    }
    return most;
  }

  render() {
    const { dom } = this;
    paintBody(dom, this.ty.x, this.opacity, this.lift.x / Math.max(1, this.c.lift * this.strength));

    const parts = this.parts;
    if (!parts || !this.ready) return;
    const off = this.deform();
    const show = off > 0.15 && !this.focused;
    if (show !== this.showing) {
      // Both layers stay painted; switching between them only changes opacity on the GPU.
      parts.wrap.style.opacity = show ? "1" : "0";
      dom.real.style.opacity = show ? "0" : "";
      this.showing = show;
    }
    if (!show) return;

    const { cols, rows, nx, PX, PY, drawn } = this;
    const tw = this.W / cols;
    const th = this.H / rows;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const t = j * cols + i;
        const k0 = j * nx + i;
        const k1 = k0 + 1;
        const k2 = k0 + nx + 1;
        const k3 = k0 + nx;

        // Nothing moved on this patch since the last frame: leave it alone.
        const q = t * 8;
        const moved =
          Math.abs(drawn[q] - PX[k0]) +
          Math.abs(drawn[q + 1] - PY[k0]) +
          Math.abs(drawn[q + 2] - PX[k1]) +
          Math.abs(drawn[q + 3] - PY[k1]) +
          Math.abs(drawn[q + 4] - PX[k2]) +
          Math.abs(drawn[q + 5] - PY[k2]) +
          Math.abs(drawn[q + 6] - PX[k3]) +
          Math.abs(drawn[q + 7] - PY[k3]);
        if (moved <= 0.02) continue;
        drawn[q] = PX[k0];
        drawn[q + 1] = PY[k0];
        drawn[q + 2] = PX[k1];
        drawn[q + 3] = PY[k1];
        drawn[q + 4] = PX[k2];
        drawn[q + 5] = PY[k2];
        drawn[q + 6] = PX[k3];
        drawn[q + 7] = PY[k3];

        const m = warp(PX[k0], PY[k0], PX[k1], PY[k1], PX[k2], PY[k2], PX[k3], PY[k3], tw, th);
        if (m) {
          parts.tiles[t].style.transform = m;
          parts.lights[t].style.transform = m;
        }
      }
    }
    this.light();
  }

  /** Redraw the light map, and each tile's patch of it, if the light (or the theme) has changed. */
  light() {
    const { S, litS, map, mapCtx, mapData, cols, rows, lightCtx } = this;
    if (!map || !mapCtx || !mapData) return;
    const sheen = document.documentElement.classList.contains("dark") ? SHEEN.dark : SHEEN.light;
    let change = sheen === this.litSheen ? 0 : 1;
    for (let k = 0; k < S.length && change < 0.002; k++) {
      const d = Math.abs(S[k] - litS[k]);
      change = Math.max(change, Number.isNaN(d) ? 1 : d);
    }
    if (change < 0.002) return;
    litS.set(S);
    this.litSheen = sheen;
    const px = mapData.data;
    for (let k = 0; k < S.length; k++) {
      const s = S[k];
      const [r, g, b, most] = s >= 0 ? sheen.away : sheen.toward;
      px[k * 4] = r;
      px[k * 4 + 1] = g;
      px[k * 4 + 2] = b;
      px[k * 4 + 3] = Math.round(Math.min(1, Math.abs(s)) * most * 255);
    }
    mapCtx.putImageData(mapData, 0, 0);
    const src = this.lightSrc;
    for (let t = 0; t < cols * rows; t++) {
      const ctx = lightCtx[t];
      if (!ctx) continue;
      ctx.clearRect(0, 0, LIGHT_RES, LIGHT_RES);
      ctx.drawImage(map, src[t * 4], src[t * 4 + 1], src[t * 4 + 2], src[t * 4 + 3], 0, 0, LIGHT_RES, LIGHT_RES);
    }
  }
}
