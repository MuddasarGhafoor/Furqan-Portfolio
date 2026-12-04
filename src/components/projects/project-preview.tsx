import { Parallax } from "@/components/motion";
import { PreviewPlayer } from "@/components/projects/preview-player";
import type { PreviewKind, Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/*
 * Drawn product previews: a browser window with a believable interface for each project.
 * Plain SVG (one 960×600 canvas) using the site's color tokens, so it scales crisply and
 * follows light/dark mode. Replace with real screenshots later if you prefer: render an
 * <Image> inside the panel instead of the <svg>.
 *
 * Each scene "plays" like a short screen recording when it scrolls into view: parts build in
 * one after another (<P>), charts draw themselves, and a mouse pointer moves around (<Cursor>).
 * The timings live in the `d` props below; the animations are CSS (`.pv*` in globals.css).
 */

const C = {
  card: "var(--card)",
  muted: "var(--muted)",
  border: "var(--border)",
  fg: "var(--foreground)",
  mfg: "var(--muted-foreground)",
  /** Skeleton text lines. */
  line: "color-mix(in oklch, var(--muted-foreground) 20%, transparent)",
  sidebar: "color-mix(in oklch, var(--muted) 70%, var(--card))",
  good: "oklch(0.6 0.13 155)",
};

const accent = (hue: number, alpha?: number) => `oklch(0.62 0.14 ${hue}${alpha === undefined ? "" : ` / ${alpha}`})`;

type ProjectPreviewProps = {
  project: Pick<Project, "preview" | "hue" | "name">;
  className?: string;
  /** Classes for the drawn window, e.g. a hover lift from the parent card. */
  windowClassName?: string;
  /** Let the window drift inside its panel while the page scrolls. */
  parallax?: boolean;
  /** When the panel is narrower than the drawing: keep it centered, or pinned to the left edge. */
  align?: "center" | "left";
};

export function ProjectPreview({
  project,
  className,
  windowClassName,
  parallax = false,
  align = "center",
}: ProjectPreviewProps) {
  const Scene = scenes[project.preview];
  const svg = (
    <svg
      viewBox="0 0 960 600"
      preserveAspectRatio={align === "left" ? "xMinYMin slice" : "xMidYMin slice"}
      // overflow-visible: the window continues below the canvas, so drifting up never shows a cut edge.
      className={cn("absolute inset-0 size-full overflow-visible font-sans select-none", windowClassName)}
      aria-hidden="true"
    >
      <Scene h={project.hue} />
      <Cursor scene={project.preview} />
    </svg>
  );

  return (
    <PreviewPlayer
      label={`Interface preview of ${project.name}`}
      className={cn(
        "relative size-full overflow-hidden bg-[oklch(0.952_0.02_var(--hue))] dark:bg-[oklch(0.235_0.026_var(--hue))]",
        className,
      )}
      style={{ "--hue": project.hue } as React.CSSProperties}
    >
      {parallax ? (
        <Parallax className="absolute inset-0" y={[36, -36]}>
          {svg}
        </Parallax>
      ) : (
        svg
      )}
    </PreviewPlayer>
  );
}

/* ------------------------------------------------------------------ */
/* Playback                                                            */
/* ------------------------------------------------------------------ */

type Build = "rise" | "fade" | "pop" | "left" | "right" | "grow-y" | "grow-x" | "spin" | "type";

/** Builds its children in `d` seconds after the preview comes into view. */
function P({ children, d = 0, a = "rise" }: { children: React.ReactNode; d?: number; a?: Build }) {
  return (
    <g className={`pv pv-${a}`} style={{ "--d": `${d}s` } as React.CSSProperties}>
      {children}
    </g>
  );
}

/** A mouse pointer that tours the scene on a loop (paths: `pv-cursor-*` in globals.css). */
function Cursor({ scene }: { scene: PreviewKind }) {
  return (
    <g className={`pv-cursor pv-cursor-${scene}`} style={{ transform: "translate(980px, 560px)" }}>
      <path
        d="M0 0 L0 21 L5.5 16 L9.5 25 L13.5 23.2 L9.6 14.6 L17 14.2 Z"
        fill={C.fg}
        stroke={C.card}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function Frame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <g>
      <rect x="72" y="64" width="816" height="620" rx="14" fill={C.card} stroke={C.border} strokeWidth="1.5" />
      <line x1="72" x2="888" y1="104" y2="104" stroke={C.border} strokeWidth="1.5" />
      {[96, 114, 132].map((cx) => (
        <circle key={cx} cx={cx} cy="84" r="5" fill={C.line} />
      ))}
      <rect x="370" y="73" width="220" height="22" rx="11" fill={C.muted} />
      <text x="480" y="88" textAnchor="middle" fontSize="11" fill={C.mfg}>
        {url}
      </text>
      {children}
    </g>
  );
}

function T({
  x,
  y,
  size = 12.5,
  weight = 400,
  color = C.fg,
  anchor,
  spacing,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  weight?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  spacing?: number;
  children: React.ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={color} textAnchor={anchor} letterSpacing={spacing}>
      {children}
    </text>
  );
}

function Line({ x, y, w, h = 7, color = C.line }: { x: number; y: number; w: number; h?: number; color?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={color} />;
}

function Box({
  x,
  y,
  w,
  h,
  r = 10,
  fill = C.card,
  stroke = C.border,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  fill?: string;
  stroke?: string | null;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      fill={fill}
      stroke={stroke ?? undefined}
      strokeWidth={stroke ? 1.25 : undefined}
    />
  );
}

/** App sidebar with a brand dot and nav items; `active` is the highlighted item. */
function Sidebar({ h, brand, items, active }: { h: number; brand: string; items: string[]; active: number }) {
  return (
    <P a="left" d={0.05}>
      <rect x="73" y="105" width="159" height="580" fill={C.sidebar} />
      <line x1="232" x2="232" y1="104" y2="600" stroke={C.border} strokeWidth="1.25" />
      <rect x="90" y="122" width="18" height="18" rx="5" fill={accent(h)} />
      <T x={116} y={136} size={14} weight={600}>
        {brand}
      </T>
      {items.map((label, i) => {
        const y = 170 + i * 32;
        const isActive = i === active;
        return (
          <P key={label} a="left" d={0.2 + i * 0.06}>
            {isActive && <Box x={84} y={y - 14} w={136} h={28} r={7} />}
            <rect x="96" y={y - 6} width="12" height="12" rx="3" fill={isActive ? accent(h) : C.line} />
            <T x={116} y={y + 4} size={12.5} weight={isActive ? 500 : 400} color={isActive ? C.fg : C.mfg}>
              {label}
            </T>
          </P>
        );
      })}
    </P>
  );
}

type Pt = readonly [number, number];

function toPoints(values: number[], x: number, y: number, w: number, h: number, max: number): Pt[] {
  const step = w / (values.length - 1);
  return values.map((v, i) => [x + i * step, y + h - (v / max) * h] as const);
}

/** Smooth line through the points (Catmull-Rom converted to cubic Béziers). */
function smoothPath(pts: Pt[]) {
  const r = (n: number) => Math.round(n * 10) / 10;
  let d = `M${r(pts[0][0])} ${r(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${r(c1[0])} ${r(c1[1])} ${r(c2[0])} ${r(c2[1])} ${r(p2[0])} ${r(p2[1])}`;
  }
  return d;
}

function Avatar({
  cx,
  cy,
  r = 14,
  hue,
  initials,
}: {
  cx: number;
  cy: number;
  r?: number;
  hue: number;
  initials: string;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={accent(hue, 0.22)} />
      <T x={cx} y={cy + r * 0.28} size={r * 0.72} weight={600} anchor="middle" color={accent(hue)}>
        {initials}
      </T>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

function AnalyticsScene({ h }: { h: number }) {
  const kpis = [
    { label: "Revenue", value: "$48,290", delta: "+12.4%" },
    { label: "Active users", value: "12,480", delta: "+8.1%" },
    { label: "Churn rate", value: "2.1%", delta: "−0.6%" },
  ];
  const current = [32, 38, 35, 46, 44, 52, 49, 58, 63, 60, 71, 78];
  const previous = [28, 30, 33, 31, 37, 36, 41, 40, 44, 47, 46, 50];
  const plot = { x: 272, y: 336, w: 368, h: 124 };
  const cur = toPoints(current, plot.x, plot.y, plot.w, plot.h, 85);
  const prev = toPoints(previous, plot.x, plot.y, plot.w, plot.h, 85);
  const curPath = smoothPath(cur);
  const area = `${curPath} L${plot.x + plot.w} ${plot.y + plot.h} L${plot.x} ${plot.y + plot.h} Z`;
  const last = cur[cur.length - 1];

  const donut = { cx: 768, cy: 372, r: 42 };
  const circumference = 2 * Math.PI * donut.r;
  const segments = [
    { share: 0.46, color: accent(h) },
    { share: 0.28, color: accent(h, 0.6) },
    { share: 0.16, color: accent(h, 0.32) },
    { share: 0.1, color: C.line },
  ];
  let offset = 0;

  return (
    <Frame url="app.pulse.io/overview">
      <Sidebar h={h} brand="Pulse" items={["Overview", "Reports", "Funnels", "Customers", "Settings"]} active={0} />

      <P d={0.15}>
        <T x={256} y={142} size={20} weight={600}>
          Overview
        </T>
        <T x={256} y={162} size={11.5} color={C.mfg}>
          Last 30 days · All channels
        </T>
      </P>
      <P a="fade" d={0.3}>
        <Box x={736} y={126} w={128} h={30} r={8} />
        <T x={752} y={145} size={11.5}>
          Last 30 days
        </T>
        <path
          d="M840 138 l4 4 l4 -4"
          fill="none"
          stroke={C.mfg}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </P>

      {kpis.map((k, i) => {
        const x = 256 + i * 208;
        return (
          <P key={k.label} d={0.3 + i * 0.12}>
            <Box x={x} y={182} w={192} h={86} />
            <T x={x + 16} y={208} size={11.5} color={C.mfg}>
              {k.label}
            </T>
            <T x={x + 16} y={244} size={24} weight={600} spacing={-0.5}>
              {k.value}
            </T>
            <P a="pop" d={0.95 + i * 0.12}>
              <rect x={x + 124} y={228} width={54} height={20} rx={10} fill="oklch(0.6 0.13 155 / 0.14)" />
              <T x={x + 151} y={242} size={10.5} weight={600} anchor="middle" color={C.good}>
                {k.delta}
              </T>
            </P>
          </P>
        );
      })}

      {/* Revenue chart */}
      <P d={0.55}>
        <Box x={256} y={284} w={400} h={206} />
        <T x={272} y={310} size={12.5} weight={600}>
          Revenue
        </T>
        <circle cx={524} cy={306} r={4} fill={accent(h)} />
        <T x={532} y={310} size={10.5} color={C.mfg}>
          This period
        </T>
        <circle cx={598} cy={306} r={4} fill={C.line} />
        <T x={606} y={310} size={10.5} color={C.mfg}>
          Previous
        </T>
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1={plot.x}
            x2={plot.x + plot.w}
            y1={plot.y + (plot.h / 3) * i}
            y2={plot.y + (plot.h / 3) * i}
            stroke={C.border}
            strokeDasharray="3 4"
          />
        ))}
        <P a="fade" d={1}>
          <path d={smoothPath(prev)} fill="none" stroke={C.line} strokeWidth="2" strokeDasharray="5 5" />
        </P>
        <P a="fade" d={2}>
          <path d={area} fill={accent(h, 0.1)} />
        </P>
        <path
          d={curPath}
          pathLength={1}
          className="pv pv-draw"
          style={{ "--d": "0.9s" } as React.CSSProperties}
          fill="none"
          stroke={accent(h)}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* The latest point keeps pinging, like a live feed. */}
        <circle
          cx={last[0]}
          cy={last[1]}
          r={5}
          fill={accent(h, 0.5)}
          className="pv-loop-pulse"
          style={{ "--d": "2.9s" } as React.CSSProperties}
        />
        <P a="pop" d={2.7}>
          <circle cx={last[0]} cy={last[1]} r={5} fill={C.card} stroke={accent(h)} strokeWidth="2.5" />
        </P>
        {["Jan", "Mar", "May", "Jul", "Sep", "Nov"].map((m, i) => (
          <T key={m} x={plot.x + (plot.w / 5) * i} y={478} size={10} color={C.mfg} anchor="middle">
            {m}
          </T>
        ))}
      </P>

      {/* Channels donut */}
      <P d={0.65}>
        <Box x={672} y={284} w={192} h={206} />
        <T x={688} y={310} size={12.5} weight={600}>
          Channels
        </T>
      </P>
      <P a="spin" d={0.95}>
        <g transform={`rotate(-90 ${donut.cx} ${donut.cy})`}>
          {segments.map((s) => {
            const length = s.share * circumference;
            const el = (
              <circle
                key={s.color}
                cx={donut.cx}
                cy={donut.cy}
                r={donut.r}
                fill="none"
                stroke={s.color}
                strokeWidth="14"
                strokeDasharray={`${length - 2} ${circumference - length + 2}`}
                strokeDashoffset={-offset}
              />
            );
            offset += length;
            return el;
          })}
        </g>
      </P>
      <P a="pop" d={1.7}>
        <T x={donut.cx} y={donut.cy + 5} size={15} weight={600} anchor="middle">
          46%
        </T>
      </P>
      <P a="fade" d={1.4}>
        {[
          ["Organic", accent(h)],
          ["Paid", accent(h, 0.6)],
          ["Email", accent(h, 0.32)],
          ["Other", C.line],
        ].map(([label, color], i) => {
          const x = 692 + (i % 2) * 86;
          const y = 444 + Math.floor(i / 2) * 22;
          return (
            <g key={label}>
              <circle cx={x} cy={y - 4} r={4} fill={color} />
              <T x={x + 10} y={y} size={10.5} color={C.mfg}>
                {label}
              </T>
            </g>
          );
        })}
      </P>

      {/* Table peeking from the bottom */}
      <P d={1.1}>
        <Box x={256} y={506} w={608} h={140} />
        <T x={272} y={532} size={12.5} weight={600}>
          Top campaigns
        </T>
        {[0, 1].map((i) => (
          <g key={i}>
            <line x1={256} x2={864} y1={548 + i * 30} y2={548 + i * 30} stroke={C.border} />
            <P a="grow-x" d={1.4 + i * 0.15}>
              <Line x={272} y={560 + i * 30} w={150 - i * 30} />
              <Line x={520} y={560 + i * 30} w={60} />
              <Line x={780} y={560 + i * 30} w={64} color={accent(h, 0.35)} />
            </P>
          </g>
        ))}
      </P>
    </Frame>
  );
}

function CommerceScene({ h }: { h: number }) {
  const products = [
    { name: "Canvas Tote", price: "$48", kind: "bag" },
    { name: "Stoneware Vase", price: "$36", kind: "vase" },
    { name: "Wool Beanie", price: "$29", kind: "beanie" },
  ] as const;

  function Product({
    kind,
    x,
    y,
    s = 1,
  }: {
    kind: (typeof products)[number]["kind"];
    x: number;
    y: number;
    s?: number;
  }) {
    // Centered at (x, y), drawn at scale s.
    const t = `translate(${x} ${y}) scale(${s})`;
    if (kind === "bag")
      return (
        <g transform={t}>
          <path d="M-18 -30 a18 20 0 0 1 36 0" fill="none" stroke={accent(h, 0.75)} strokeWidth="5" />
          <rect x="-34" y="-30" width="68" height="70" rx="6" fill={accent(h, 0.55)} />
          <rect x="-34" y="-30" width="68" height="14" rx="6" fill={accent(h, 0.7)} />
        </g>
      );
    if (kind === "vase")
      return (
        <g transform={t}>
          <rect x="-11" y="-42" width="22" height="16" rx="4" fill={accent(h, 0.7)} />
          <ellipse cx="0" cy="8" rx="32" ry="36" fill={accent(h, 0.5)} />
          <rect x="-20" y="38" width="40" height="6" rx="3" fill={accent(h, 0.7)} />
        </g>
      );
    return (
      <g transform={t}>
        <circle cx="0" cy="-38" r="8" fill={accent(h, 0.75)} />
        <path d="M-36 14 a36 44 0 0 1 72 0 Z" fill={accent(h, 0.55)} />
        <rect x="-40" y="10" width="80" height="22" rx="6" fill={accent(h, 0.72)} />
      </g>
    );
  }

  return (
    <Frame url="cartly.store/new-in">
      {/* Store header */}
      <P a="fade" d={0.05}>
        <T x={104} y={135} size={15} weight={700} spacing={3}>
          CARTLY
        </T>
        {[
          ["New in", 232],
          ["Women", 298],
          ["Men", 362],
          ["Journal", 412],
          ["Sale", 474],
        ].map(([l, x], i) => (
          <T key={l} x={x as number} y={135} size={12} color={i === 0 ? C.fg : C.mfg} weight={i === 0 ? 500 : 400}>
            {l}
          </T>
        ))}
        <circle cx={580} cy={130} r={7} fill="none" stroke={C.mfg} strokeWidth="1.6" />
        <line x1={585} y1={135} x2={590} y2={140} stroke={C.mfg} strokeWidth="1.6" strokeLinecap="round" />
      </P>
      <line x1={72} x2={888} y1={156} y2={156} stroke={C.border} strokeWidth="1.25" />

      {/* Product grid */}
      <P d={0.15}>
        <T x={104} y={194} size={18} weight={600}>
          New arrivals
        </T>
        <T x={104} y={214} size={11.5} color={C.mfg}>
          Spring collection · 24 pieces
        </T>
      </P>
      <P a="fade" d={0.3}>
        <Box x={524} y={182} w={84} h={28} r={8} />
        <T x={538} y={200} size={11}>
          Sort
        </T>
        <path
          d="M584 193 l4 4 l4 -4"
          fill="none"
          stroke={C.mfg}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </P>
      {products.map((p, i) => {
        const x = 104 + i * 176;
        return (
          <P key={p.name} d={0.3 + i * 0.14}>
            <Box x={x} y={232} w={152} h={184} fill={accent(h, 0.1)} stroke={null} />
            <P a="pop" d={0.6 + i * 0.14}>
              <Product kind={p.kind} x={x + 76} y={326} />
            </P>
            {i === 0 && (
              <>
                <rect x={x + 10} y={242} width={42} height={18} rx={9} fill={C.card} />
                <T x={x + 31} y={255} size={9.5} weight={600} anchor="middle">
                  NEW
                </T>
              </>
            )}
            <T x={x} y={440} size={12.5} weight={500}>
              {p.name}
            </T>
            <T x={x} y={458} size={12} color={C.mfg}>
              {p.price}
            </T>
          </P>
        );
      })}
      <P a="fade" d={0.9}>
        {[0, 1, 2].map((i) => (
          <Box key={i} x={104 + i * 176} y={482} w={152} h={140} fill={accent(h, 0.07)} stroke={null} />
        ))}
      </P>

      {/* Cart drawer: slides in from the right, then fills up. */}
      <P a="right" d={1}>
        <rect x={632} y={157} width={255} height={460} fill={C.card} />
        <line x1={632} x2={632} y1={156} y2={600} stroke={C.border} strokeWidth="1.25" />
        <T x={656} y={192} size={14} weight={600}>
          Your bag (2)
        </T>
        <path d="M854 182 l10 10 M864 182 l-10 10" stroke={C.mfg} strokeWidth="1.6" strokeLinecap="round" />
        {[
          {
            name: "Canvas Tote",
            meta: "Natural · Qty 1",
            price: "$48.00",
            kind: "bag" as const,
          },
          {
            name: "Stoneware Vase",
            meta: "Sand · Qty 1",
            price: "$36.00",
            kind: "vase" as const,
          },
        ].map((item, i) => {
          const y = 214 + i * 76;
          return (
            <P key={item.name} d={1.35 + i * 0.2}>
              <Box x={656} y={y} w={56} h={56} r={8} fill={accent(h, 0.1)} stroke={null} />
              <Product kind={item.kind} x={684} y={y + 30} s={0.42} />
              <T x={724} y={y + 22} size={12} weight={500}>
                {item.name}
              </T>
              <T x={724} y={y + 40} size={10.5} color={C.mfg}>
                {item.meta}
              </T>
              <T x={864} y={y + 22} size={12} weight={500} anchor="end">
                {item.price}
              </T>
            </P>
          );
        })}
        <P a="fade" d={1.8}>
          <line x1={656} x2={864} y1={378} y2={378} stroke={C.border} />
          <T x={656} y={404} size={11.5} color={C.mfg}>
            Subtotal
          </T>
          <T x={864} y={404} size={11.5} anchor="end">
            $84.00
          </T>
          <T x={656} y={428} size={11.5} color={C.mfg}>
            Shipping
          </T>
          <T x={864} y={428} size={11.5} anchor="end" color={C.good} weight={500}>
            Free
          </T>
        </P>
        <P a="pop" d={2.1}>
          <g className="pv-loop-breathe" style={{ "--d": "3s" } as React.CSSProperties}>
            <rect x={656} y={450} width={208} height={42} rx={9} fill={C.fg} />
            <T x={760} y={476} size={13} weight={600} anchor="middle" color={C.card}>
              Checkout · $84.00
            </T>
          </g>
        </P>
        <P a="fade" d={2.3}>
          <T x={760} y={516} size={10.5} anchor="middle" color={C.mfg}>
            Secure payment · Free returns
          </T>
        </P>
      </P>
    </Frame>
  );
}

function ChatScene({ h }: { h: number }) {
  const channels = ["general", "design", "launch", "clients"];
  return (
    <Frame url="relay.northwind.team/launch">
      {/* Sidebar */}
      <P a="left" d={0.05}>
        <rect x="73" y="105" width="179" height="580" fill={C.sidebar} />
        <line x1="252" x2="252" y1="104" y2="600" stroke={C.border} strokeWidth="1.25" />
        <T x={96} y={138} size={14} weight={600}>
          Northwind
        </T>
        <path
          d="M182 131 l4 4 l4 -4"
          fill="none"
          stroke={C.mfg}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <T x={96} y={176} size={9.5} weight={600} spacing={1} color={C.mfg}>
          CHANNELS
        </T>
        {channels.map((c, i) => {
          const y = 202 + i * 28;
          const active = c === "launch";
          return (
            <g key={c}>
              {active && <rect x={84} y={y - 17} width={156} height={26} rx={7} fill={accent(h, 0.14)} />}
              <T x={96} y={y} size={12.5} weight={active ? 600 : 400} color={active ? C.fg : C.mfg}>
                {`# ${c}`}
              </T>
              {c === "clients" && (
                <P a="pop" d={2.4}>
                  <rect x={212} y={y - 12} width={20} height={16} rx={8} fill={accent(h)} />
                  <T x={222} y={y} size={9.5} weight={600} anchor="middle" color="white">
                    3
                  </T>
                </P>
              )}
            </g>
          );
        })}
        <T x={96} y={340} size={9.5} weight={600} spacing={1} color={C.mfg}>
          DIRECT MESSAGES
        </T>
        {[
          ["Ayesha", 30, "AK"],
          ["Bilal", 200, "BH"],
          ["Sara", 330, "SM"],
        ].map(([name, hue, initials], i) => {
          const y = 368 + i * 30;
          return (
            <g key={name}>
              <Avatar cx={104} cy={y - 4} r={9} hue={hue as number} initials={initials as string} />
              <circle cx={111} cy={y + 3} r={3.5} fill={C.good} stroke={C.sidebar} strokeWidth="2" />
              <T x={122} y={y} size={12.5} color={C.mfg}>
                {name}
              </T>
            </g>
          );
        })}
      </P>

      {/* Channel header */}
      <P a="fade" d={0.2}>
        <T x={276} y={136} size={15} weight={600}>
          # launch
        </T>
        <T x={350} y={136} size={12} color={C.mfg}>
          Release planning for v2.4
        </T>
        {[0, 1, 2].map((i) => (
          <Avatar key={i} cx={800 + i * 16} cy={130} r={11} hue={[30, 200, 330][i]} initials={["A", "B", "S"][i]} />
        ))}
        <T x={850} y={135} size={11} color={C.mfg}>
          12
        </T>
      </P>
      <line x1={252} x2={888} y1={156} y2={156} stroke={C.border} strokeWidth="1.25" />

      {/* Messages arrive one by one, like a live conversation. */}
      <P d={0.45}>
        <Avatar cx={292} cy={192} hue={30} initials="AK" />
        <T x={316} y={188} size={12.5} weight={600}>
          Ayesha Khan
        </T>
        <T x={400} y={188} size={11} color={C.mfg}>
          10:24
        </T>
        <T x={316} y={208} size={12.5}>
          Staging build is green. All 214 checks passing.
        </T>
      </P>

      <P d={1.05}>
        <Avatar cx={292} cy={244} hue={200} initials="BH" />
        <T x={316} y={240} size={12.5} weight={600}>
          Bilal Hassan
        </T>
        <T x={398} y={240} size={11} color={C.mfg}>
          10:26
        </T>
        <T x={316} y={260} size={12.5}>
          Nice. I&apos;ll run the migration at 5, then we ship.
        </T>
      </P>
      <P a="fade" d={1.4}>
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={322 + i * 10}
            cy={284}
            r={6}
            fill={accent([30, 330, h][i], 0.35)}
            stroke={C.card}
            strokeWidth="2"
          />
        ))}
        <T x={350} y={288} size={11} weight={500} color={accent(h)}>
          3 replies
        </T>
        <T x={406} y={288} size={11} color={C.mfg}>
          Last reply 2 min ago
        </T>
      </P>

      <P d={1.75}>
        <Avatar cx={292} cy={326} hue={330} initials="SM" />
        <T x={316} y={322} size={12.5} weight={600}>
          Sara Malik
        </T>
        <T x={386} y={322} size={11} color={C.mfg}>
          10:31
        </T>
        <T x={316} y={342} size={12.5}>
          Changelog draft is ready. Could someone review the copy?
        </T>
      </P>
      <P a="pop" d={2.1}>
        <Box x={316} y={356} w={232} h={50} r={9} />
        <rect x={328} y={367} width={28} height={28} rx={6} fill={accent(h, 0.16)} />
        <path d="M336 375 h8 l4 4 v10 h-12 Z" fill="none" stroke={accent(h)} strokeWidth="1.5" strokeLinejoin="round" />
        <T x={368} y={378} size={12} weight={500}>
          changelog-v2.4.md
        </T>
        <T x={368} y={394} size={10.5} color={C.mfg}>
          Markdown · 4 KB
        </T>
      </P>

      {/* Typing indicator: the dots keep bouncing. */}
      <P a="fade" d={2.6}>
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={322 + i * 9}
            cy={432}
            r={3}
            fill={C.mfg}
            opacity={0.6}
            className="pv-loop-bounce"
            style={{ "--d": `${i * 0.15}s` } as React.CSSProperties}
          />
        ))}
        <T x={350} y={436} size={11} color={C.mfg}>
          Bilal is typing…
        </T>
      </P>

      {/* Composer */}
      <P d={0.7}>
        <Box x={276} y={458} w={588} h={70} r={11} />
        <T x={294} y={486} size={12.5} color={C.mfg}>
          Message #launch
        </T>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={294 + i * 24} y={504} width={14} height={14} rx={4} fill={C.line} />
        ))}
        <rect x={818} y={496} width={32} height={26} rx={7} fill={accent(h)} />
        <path
          d="M828 509 h12 m-5 -5 l5 5 l-5 5"
          fill="none"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </P>
    </Frame>
  );
}

function ClinicScene({ h }: { h: number }) {
  const days = [
    ["Mon", "9"],
    ["Tue", "10"],
    ["Wed", "11"],
    ["Thu", "12"],
    ["Fri", "13"],
  ];
  const hours = ["09:00", "10:00", "11:00", "12:00", "13:00"];
  const appointments = [
    {
      y: 266,
      height: 44,
      hue: h,
      name: "Amina Khan",
      meta: "Check-up · Dr. Malik",
      time: "09:00",
    },
    {
      y: 336,
      height: 44,
      hue: 30,
      name: "Hassan Ali",
      meta: "Follow-up · Dr. Iqbal",
      time: "10:15",
    },
    {
      y: 392,
      height: 36,
      hue: 260,
      name: "Zara Ahmed",
      meta: "Vaccination",
      time: "11:15",
    },
    {
      y: 448,
      height: 44,
      hue: h,
      name: "Omar Farooq",
      meta: "Consultation · Dr. Malik",
      time: "12:00",
    },
  ];
  return (
    <Frame url="caredesk.clinic/appointments">
      <Sidebar h={h} brand="CareDesk" items={["Today", "Appointments", "Patients", "Billing", "Reports"]} active={1} />

      <P d={0.15}>
        <T x={256} y={142} size={20} weight={600}>
          Appointments
        </T>
        <T x={256} y={162} size={11.5} color={C.mfg}>
          Thursday, 12 March · Gulberg clinic
        </T>
      </P>
      <P a="pop" d={0.4}>
        <rect x={714} y={126} width={150} height={32} rx={8} fill={C.fg} />
        <T x={789} y={146} size={12} weight={600} anchor="middle" color={C.card}>
          + New appointment
        </T>
      </P>

      {days.map(([d, n], i) => {
        const x = 256 + i * 83.5;
        const active = i === 3;
        return (
          <P key={d} d={0.3 + i * 0.07}>
            <Box x={x} y={182} w={74} h={54} r={9} fill={active ? C.fg : C.card} stroke={active ? null : C.border} />
            <T x={x + 37} y={203} size={10.5} anchor="middle" color={active ? C.card : C.mfg}>
              {d}
            </T>
            <T x={x + 37} y={225} size={16} weight={600} anchor="middle" color={active ? C.card : C.fg}>
              {n}
            </T>
          </P>
        );
      })}

      <P a="fade" d={0.55}>
        {hours.map((t, i) => {
          const y = 266 + i * 56;
          return (
            <g key={t}>
              <T x={256} y={y + 4} size={10.5} color={C.mfg}>
                {t}
              </T>
              <line x1={300} x2={664} y1={y} y2={y} stroke={C.border} strokeDasharray="3 4" />
            </g>
          );
        })}
      </P>
      {/* Bookings slide into the calendar one after another. */}
      {appointments.map((a, i) => (
        <P key={a.name} a="left" d={0.75 + i * 0.2}>
          <rect x={308} y={a.y + 2} width={348} height={a.height} rx={8} fill={accent(a.hue, 0.13)} />
          <rect x={308} y={a.y + 2} width={4} height={a.height} rx={2} fill={accent(a.hue)} />
          <T x={324} y={a.y + (a.height > 40 ? 20 : 24)} size={12} weight={600}>
            {a.name}
          </T>
          {a.height > 40 && (
            <T x={324} y={a.y + 37} size={10.5} color={C.mfg}>
              {a.meta}
            </T>
          )}
          <T x={644} y={a.y + 20} size={10.5} anchor="end" color={C.mfg}>
            {a.time}
          </T>
        </P>
      ))}
      {/* The "now" line draws across, and its dot keeps pinging. */}
      <P a="grow-x" d={1.7}>
        <line x1={300} x2={664} y1={436} y2={436} stroke="oklch(0.62 0.18 30)" strokeWidth="1.5" />
      </P>
      <circle
        cx={300}
        cy={436}
        r={4}
        fill="oklch(0.62 0.18 30)"
        className="pv-loop-pulse"
        style={{ "--d": "2.2s" } as React.CSSProperties}
      />
      <P a="pop" d={1.7}>
        <circle cx={300} cy={436} r={4} fill="oklch(0.62 0.18 30)" />
      </P>

      {/* Patient card */}
      <P a="right" d={0.9}>
        <Box x={680} y={182} w={184} h={300} />
        <P a="pop" d={1.2}>
          <Avatar cx={772} cy={230} r={24} hue={h} initials="AK" />
        </P>
        <T x={772} y={276} size={13} weight={600} anchor="middle">
          Amina Khan
        </T>
        <T x={772} y={293} size={10.5} anchor="middle" color={C.mfg}>
          Patient #10482
        </T>
        <line x1={680} x2={864} y1={310} y2={310} stroke={C.border} />
        {[
          ["Blood pressure", "118/76"],
          ["Heart rate", "72 bpm"],
          ["Weight", "61 kg"],
          ["Last visit", "12 Feb"],
        ].map(([label, value], i) => (
          <P key={label} a="fade" d={1.35 + i * 0.1}>
            <T x={696} y={336 + i * 24} size={10.5} color={C.mfg}>
              {label}
            </T>
            <T x={848} y={336 + i * 24} size={11} weight={500} anchor="end">
              {value}
            </T>
          </P>
        ))}
        <P a="pop" d={1.8}>
          <Box x={696} y={430} w={152} h={34} r={8} />
          <T x={772} y={451} size={11.5} weight={500} anchor="middle">
            Open record
          </T>
        </P>
      </P>
    </Frame>
  );
}

function AssistantScene({ h }: { h: number }) {
  return (
    <Frame url="help.atlas.dev/assistant">
      <P a="left" d={0.05}>
        <rect x="73" y="105" width="159" height="580" fill={C.sidebar} />
        <line x1="232" x2="232" y1="104" y2="600" stroke={C.border} strokeWidth="1.25" />
        <Box x={88} y={122} w={128} h={32} r={8} />
        <T x={152} y={142} size={12} weight={500} anchor="middle">
          + New chat
        </T>
        <T x={92} y={186} size={9.5} weight={600} spacing={1} color={C.mfg}>
          RECENT
        </T>
        {["Reset workspace password", "Webhook retries", "SSO with Okta", "API rate limits", "Export billing data"].map(
          (title, i) => {
            const y = 212 + i * 28;
            return (
              <g key={title}>
                {i === 0 && <Box x={84} y={y - 17} w={140} h={26} r={7} />}
                <T x={96} y={y} size={11.5} color={i === 0 ? C.fg : C.mfg} weight={i === 0 ? 500 : 400}>
                  {title.length > 19 ? `${title.slice(0, 18)}…` : title}
                </T>
              </g>
            );
          },
        )}
      </P>

      <P a="fade" d={0.2}>
        <T x={256} y={138} size={14} weight={600}>
          Atlas
        </T>
        <rect x={302} y={125} width={88} height={18} rx={9} fill={accent(h, 0.14)} />
        <T x={346} y={138} size={9.5} weight={600} anchor="middle" color={accent(h)}>
          Answers from docs
        </T>
      </P>
      <line x1={232} x2={888} y1={160} y2={160} stroke={C.border} strokeWidth="1.25" />

      {/* Question */}
      <P a="right" d={0.45}>
        <rect x={548} y={184} width={272} height={40} rx={14} fill={C.muted} />
        <T x={564} y={209} size={12.5}>
          How do I reset a workspace password?
        </T>
      </P>

      {/* Answer: streams in line by line, with a blinking caret at the end. */}
      <P a="pop" d={1}>
        <rect x={300} y={246} width={26} height={26} rx={8} fill={accent(h)} />
        <T x={313} y={264} size={13} weight={700} anchor="middle" color="white">
          A
        </T>
      </P>
      <P a="type" d={1.25}>
        <T x={340} y={262} size={12.5}>
          Admins can reset passwords from Settings → Members.
        </T>
      </P>
      <P a="type" d={2.3}>
        <T x={340} y={284} size={12.5}>
          Open the member, choose Reset password, and they&apos;ll
        </T>
      </P>
      <P a="type" d={3.35}>
        <T x={340} y={306} size={12.5}>
          get an email link that expires after 24 hours.
        </T>
      </P>
      <P a="fade" d={4.4}>
        <rect x={622} y={296} width={2} height={14} rx={1} fill={accent(h)} className="pv-loop-blink" />
      </P>
      <P a="fade" d={4.5}>
        <T x={340} y={338} size={9.5} weight={600} spacing={1} color={C.mfg}>
          SOURCES
        </T>
        {[
          ["Members and roles", 340, 132],
          ["Security settings", 482, 124],
        ].map(([label, x, w]) => (
          <g key={label as string}>
            <Box x={x as number} y={348} w={w as number} h={28} r={7} />
            <rect x={(x as number) + 10} y={357} width={10} height={11} rx={2} fill={accent(h, 0.5)} />
            <T x={(x as number) + 28} y={366} size={11}>
              {label}
            </T>
          </g>
        ))}
        <rect x={340} y={394} width={18} height={18} rx={5} fill={C.line} />
        <rect x={364} y={394} width={18} height={18} rx={5} fill={C.line} />
        <T x={392} y={407} size={11} color={C.mfg}>
          Was this helpful?
        </T>
        <T x={820} y={407} size={11} weight={500} anchor="end" color={accent(h)}>
          Talk to a person →
        </T>
      </P>

      {/* Composer */}
      <P d={0.7}>
        <Box x={300} y={452} w={520} h={58} r={14} />
        <T x={320} y={486} size={12.5} color={C.mfg}>
          Ask anything about your workspace…
        </T>
        <circle cx={792} cy={481} r={15} fill={accent(h)} />
        <path
          d="M792 488 v-13 m-5 5 l5 -5 l5 5"
          fill="none"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <T x={560} y={536} size={10} anchor="middle" color={C.mfg}>
          Atlas can make mistakes. Every answer links to its sources.
        </T>
      </P>
    </Frame>
  );
}

function FinanceScene({ h }: { h: number }) {
  const spending = [42, 64, 38, 90, 56, 70, 48, 120, 66, 52, 84, 58, 74, 46];
  const chart = { x: 120, y: 340, w: 448, h: 128, max: 130 };
  const barW = 20;
  const gap = (chart.w - spending.length * barW) / (spending.length - 1);
  const peak = spending.indexOf(Math.max(...spending));
  const categories = [
    ["Rent", "$900", 1, 1],
    ["Groceries", "$412", 0.46, 0.7],
    ["Eating out", "$238", 0.27, 0.5],
    ["Transport", "$164", 0.18, 0.35],
  ] as const;

  return (
    <Frame url="ledger.money/overview">
      <P a="fade" d={0.05}>
        <circle cx={112} cy={130} r={10} fill={accent(h)} />
        <T x={130} y={135} size={14} weight={600}>
          Ledger
        </T>
        {["Overview", "Transactions", "Budgets", "Goals"].map((t, i) => {
          const x = 240 + i * 100;
          return (
            <g key={t}>
              <T x={x} y={135} size={12} weight={i === 0 ? 500 : 400} color={i === 0 ? C.fg : C.mfg}>
                {t}
              </T>
              {i === 0 && <rect x={x} y={154} width={56} height={2} fill={C.fg} />}
            </g>
          );
        })}
        <Avatar cx={852} cy={130} r={13} hue={h} initials="FA" />
      </P>
      <line x1={72} x2={888} y1={156} y2={156} stroke={C.border} strokeWidth="1.25" />

      <P d={0.2}>
        <T x={104} y={192} size={12} color={C.mfg}>
          Left to spend in March
        </T>
        <T x={104} y={232} size={34} weight={600} spacing={-1}>
          $1,284.50
        </T>
        <T x={104} y={256} size={11.5} color={C.mfg}>
          of $3,200 budget · 18 days left
        </T>
        <rect x={104} y={272} width={360} height={8} rx={4} fill={C.muted} />
      </P>
      <P a="grow-x" d={0.7}>
        <rect x={104} y={272} width={216} height={8} rx={4} fill={accent(h)} />
      </P>

      <P a="fade" d={0.4}>
        <rect x={664} y={182} width={192} height={32} rx={9} fill={C.muted} />
        {["1W", "1M", "3M", "1Y"].map((t, i) => (
          <g key={t}>
            {i === 1 && <Box x={668 + i * 46} y={186} w={46} h={24} r={6} />}
            <T
              x={691 + i * 46}
              y={202}
              size={11}
              weight={i === 1 ? 600 : 400}
              anchor="middle"
              color={i === 1 ? C.fg : C.mfg}
            >
              {t}
            </T>
          </g>
        ))}
      </P>

      {/* Spending chart: bars grow one after another, then the peak gets its label. */}
      <P d={0.5}>
        <Box x={104} y={298} w={480} h={200} />
        <T x={120} y={324} size={12.5} weight={600}>
          Daily spending
        </T>
        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1={chart.x}
            x2={chart.x + chart.w}
            y1={chart.y + (chart.h / 2) * i}
            y2={chart.y + (chart.h / 2) * i}
            stroke={C.border}
            strokeDasharray="3 4"
          />
        ))}
        {spending.map((v, i) => {
          const bh = (v / chart.max) * chart.h;
          const x = chart.x + i * (barW + gap);
          return (
            <P key={i} a="grow-y" d={0.85 + i * 0.05}>
              <rect
                x={x}
                y={chart.y + chart.h - bh}
                width={barW}
                height={bh}
                rx={4}
                fill={i === peak ? accent(h) : accent(h, 0.28)}
              />
            </P>
          );
        })}
        {(() => {
          const x = chart.x + peak * (barW + gap) + barW / 2;
          const y = chart.y + chart.h - (spending[peak] / chart.max) * chart.h;
          return (
            <P a="pop" d={1.9}>
              <rect x={x - 46} y={y - 36} width={92} height={26} rx={7} fill={C.fg} />
              <T x={x} y={y - 19} size={10.5} weight={600} anchor="middle" color={C.card}>
                $186 · Mar 8
              </T>
            </P>
          );
        })()}
        <T x={chart.x} y={488} size={10} color={C.mfg}>
          Mar 1
        </T>
        <T x={chart.x + chart.w} y={488} size={10} color={C.mfg} anchor="end">
          Mar 14
        </T>
      </P>

      {/* Categories */}
      <P d={0.65}>
        <Box x={600} y={298} w={256} h={200} />
        <T x={616} y={324} size={12.5} weight={600}>
          Categories
        </T>
        {categories.map(([name, amount, share, alpha], i) => {
          const y = 356 + i * 36;
          return (
            <g key={name}>
              <T x={616} y={y} size={11.5}>
                {name}
              </T>
              <T x={840} y={y} size={11.5} weight={500} anchor="end">
                {amount}
              </T>
              <rect x={616} y={y + 8} width={224} height={5} rx={2.5} fill={C.muted} />
              <P a="grow-x" d={1.1 + i * 0.12}>
                <rect x={616} y={y + 8} width={224 * share} height={5} rx={2.5} fill={accent(h, alpha)} />
              </P>
            </g>
          );
        })}
      </P>

      {/* Transactions */}
      <P d={1.2}>
        <Box x={104} y={514} w={752} h={130} />
        {[
          ["Corner Grocer", "Groceries", "−$42.10"],
          ["City Rides", "Transport", "−$6.80"],
        ].map(([name, cat, amount], i) => {
          const y = 548 + i * 40;
          return (
            <P key={name} a="left" d={1.45 + i * 0.15}>
              <circle cx={132} cy={y - 4} r={12} fill={accent(h, 0.16)} />
              <T x={154} y={y} size={12} weight={500}>
                {name}
              </T>
              <T x={360} y={y} size={11.5} color={C.mfg}>
                {cat}
              </T>
              <T x={836} y={y} size={12} weight={500} anchor="end">
                {amount}
              </T>
            </P>
          );
        })}
      </P>
    </Frame>
  );
}

const scenes: Record<PreviewKind, (props: { h: number }) => React.ReactNode> = {
  analytics: AnalyticsScene,
  commerce: CommerceScene,
  chat: ChatScene,
  clinic: ClinicScene,
  assistant: AssistantScene,
  finance: FinanceScene,
};
