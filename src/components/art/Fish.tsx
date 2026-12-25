"use client";

import { useEffect, useId, useRef } from "react";
import { attachSwimmer, type Rig } from "@/lib/swim";

/**
 * Illustrated ornamental fish: the built-in stand-ins for the photo slots (see src/lib/media.ts).
 * All fish face left.
 *
 * Motion modes
 *   "swim"  procedural undulation (src/lib/swim.ts): the whole body bends, the tail whips, fins trail.
 *   "css"   lightweight tail / fin loops, cheap enough for many small fish.
 *   "none"  still.
 * Every drawn shape carries data-flow so the swim engine can warp it; reduced motion disables both modes.
 */
export type Motion = "swim" | "css" | "none";

export type FishProps = {
  className?: string;
  /** Colourway. Each fish type has its own set. */
  variant?: string;
  motion?: Motion;
  /** Legacy switch: false = still. */
  animate?: boolean;
  /** Multiplier for swim speed. */
  speed?: number;
  /** Accessible name. When omitted the artwork is decorative (aria-hidden). */
  label?: string;
};

const mode = (p: FishProps): Motion => p.motion ?? (p.animate === false ? "none" : "css");

const a11y = (label?: string) =>
  label ? ({ role: "img", "aria-label": label } as const) : ({ "aria-hidden": true } as const);

function useRig(motion: Motion, rig: Rig, speed = 1) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (motion !== "swim" || !el) return;
    return attachSwimmer(el, rig, speed);
  }, [motion, rig, speed]);
  return ref;
}

/* ---- geometry helpers -------------------------------------------------------------------- */
const f1 = (n: number) => n.toFixed(1);
const edge = (t: number, x0: number, y0: number, y1: number, bulge: number) =>
  [x0 + bulge * Math.sin(Math.PI * t), y0 + (y1 - y0) * t] as const;

/** Straight fin rays radiating from (cx, cy) to the trailing edge. */
const rayLines = (cx: number, cy: number, x0: number, y0: number, y1: number, bulge: number, n: number) =>
  Array.from({ length: n }, (_, i) => {
    const [x, y] = edge(i / (n - 1), x0, y0, y1, bulge);
    return `M${cx},${cy} L${f1(x)},${f1(y)}`;
  }).join(" ");

/** Every other wedge between rays: gives translucent fins a ribbed membrane. */
const wedges = (cx: number, cy: number, x0: number, y0: number, y1: number, bulge: number, n: number) => {
  let d = "";
  for (let i = 0; i < n - 1; i += 2) {
    const [ax, ay] = edge(i / (n - 1), x0, y0, y1, bulge);
    const [bx, by] = edge((i + 1) / (n - 1), x0, y0, y1, bulge);
    d += `M${cx},${cy} L${f1(ax)},${f1(ay)} L${f1(bx)},${f1(by)}Z`;
  }
  return d;
};

/** Rows of small scale arcs. */
const scales = (x0: number, x1: number, y0: number, y1: number, dx: number, dy: number) => {
  let d = "";
  let r = 0;
  for (let y = y0; y <= y1; y += dy, r++)
    for (let x = x0 + (r % 2) * (dx / 2); x < x1; x += dx) d += `M${x},${y}q${dx / 2},${-dy * 0.95} ${dx},0`;
  return d;
};

const ring = (cx: number, cy: number, r: number) =>
  `M${cx - r},${cy}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0Z`;
const dots = (pts: number[][]) => pts.map(([x, y]) => `M${x},${y}h.01`).join("");

/* ---- shared parts ------------------------------------------------------------------------ */
function Common({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0.4" />
        <stop offset="0.4" stopColor="#000" stopOpacity="0" />
        <stop offset="0.72" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#fff" stopOpacity="0.34" />
      </linearGradient>
      <radialGradient id={`${id}e`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.5" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.6" />
      </radialGradient>
    </>
  );
}

function Eye({ id, cx, cy, r, iris = "#d7b56d" }: { id: string; cx: number; cy: number; r: number; iris?: string }) {
  return (
    <g data-flow="anchor" data-ax={cx}>
      <circle cx={cx} cy={cy} r={r * 1.22} fill="#030a0b" opacity="0.4" />
      <circle cx={cx} cy={cy} r={r} fill={iris} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}e)`} />
      <circle cx={cx} cy={cy} r={r * 0.6} fill="#030708" />
      <circle cx={cx - r * 0.3} cy={cy - r * 0.34} r={r * 0.28} fill="#fff" />
      <circle cx={cx + r * 0.28} cy={cy + r * 0.32} r={r * 0.11} fill="#fff" opacity="0.7" />
    </g>
  );
}

function Gill({ d }: { d: string }) {
  return (
    <>
      <path d={d} stroke="#000" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" data-flow="body" />
      <path d={d} stroke="#fff" strokeOpacity="0.24" strokeWidth="1.6" strokeLinecap="round" transform="translate(3.5 0)" data-flow="body" />
    </>
  );
}

/** Soft light without blur filters: a radial gradient that is cheap to repaint every frame. */
const Glow = ({ id, cx, cy, rx, ry, fill, opacity }: { id: string; cx: number; cy: number; rx: number; ry: number; fill: string; opacity: number }) => (
  <g data-flow="anchor" data-ax={cx}>
    <radialGradient id={`${id}g${cx}`}>
      <stop offset="0" stopColor={fill} stopOpacity={opacity} />
      <stop offset="1" stopColor={fill} stopOpacity="0" />
    </radialGradient>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id}g${cx})`} />
  </g>
);

/** A soft highlight: a wide faint stroke under a narrower bright one. */
const Soft = ({ d, w, o }: { d: string; w: number; o: number }) => (
  <>
    <path d={d} stroke="#fff" strokeOpacity={o * 0.28} strokeWidth={w * 2.4} strokeLinecap="round" data-flow="body" />
    <path d={d} stroke="#fff" strokeOpacity={o} strokeWidth={w * 0.7} strokeLinecap="round" data-flow="body" />
  </>
);

/* ================================================================================================
   Guppy
   ============================================================================================== */
const GUPPY = {
  azure: { body: ["#0a4f66", "#16a4b6", "#d9f3ee"], tail: ["#00b8a9", "#2f86ff", "#e0368c"], fin: ["#2f86ff", "#00b8a9"], blush: "#e0368c", glow: "#2f86ff" },
  sunset: { body: ["#6a1740", "#e0368c", "#ffe0cc"], tail: ["#ffb347", "#ff4f7b", "#7a2cff"], fin: ["#ff7aa8", "#ffb347"], blush: "#ffb347", glow: "#2f86ff" },
  emerald: { body: ["#0a4d2e", "#2fbf71", "#eaf8cf"], tail: ["#7bd96a", "#00b8a9", "#2f86ff"], fin: ["#7bd96a", "#00b8a9"], blush: "#e0368c", glow: "#00b8a9" },
  royal: { body: ["#1b1560", "#5b4bff", "#e0dcff"], tail: ["#2f86ff", "#7a2cff", "#e0368c"], fin: ["#7a2cff", "#2f86ff"], blush: "#ffd166", glow: "#7a2cff" },
} as const;

const GUPPY_RIG: Rig = {
  head: 70, tail: 632, attach: 380, amp: 15, whip: 14,
  dorsal: { base: 130, tip: 20, sway: 11 },
  anal: { base: 268, tip: 324, sway: 7 },
  pectoral: { x: 164, y: 216, deg: 15 },
};

export function Guppy(props: FishProps) {
  const { className, variant = "azure", label } = props;
  const motion = mode(props), css = motion === "css";
  const ref = useRig(motion, GUPPY_RIG, props.speed);
  const id = useId().replace(/:/g, "");
  const p = GUPPY[variant as keyof typeof GUPPY] ?? GUPPY.azure;
  const body = "M70,205 C80,160 150,128 245,126 C310,124 352,150 386,191 L386,212 C350,246 300,270 235,272 C150,274 80,250 70,205 Z";
  const tail = "M380,192 C440,140 520,66 598,36 C626,120 634,282 600,368 C520,334 440,262 380,212 Z";
  const dorsal = "M230,129 C252,80 304,40 376,20 C376,70 368,112 352,152 C318,138 268,130 230,129 Z";
  const anal = "M232,270 C252,300 292,320 336,324 C324,298 308,276 292,262 Z";
  const pelvic = "M200,262 C196,292 214,316 238,322 C240,300 236,280 228,266 Z";
  const pectoral = "M156,214 C132,250 150,288 194,300 C204,264 194,234 172,214 Z";
  return (
    <svg ref={ref} viewBox="0 0 640 400" className={className} {...a11y(label)} fill="none">
      <defs>
        <Common id={id} />
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.body[0]} /><stop offset="0.5" stopColor={p.body[1]} /><stop offset="1" stopColor={p.body[2]} />
        </linearGradient>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={p.tail[0]} stopOpacity="0.95" /><stop offset="0.55" stopColor={p.tail[1]} stopOpacity="0.8" /><stop offset="1" stopColor={p.tail[2]} stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={p.fin[0]} stopOpacity="0.85" /><stop offset="1" stopColor={p.fin[1]} stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor={p.glow} stopOpacity="0" /><stop offset="0.45" stopColor={p.glow} stopOpacity="0.28" />
          <stop offset="0.8" stopColor={p.blush} stopOpacity="0.4" /><stop offset="1" stopColor={p.blush} stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}c`}><path d={body} data-flow="body" /></clipPath>
      </defs>
      <g className={css ? "fish-body" : undefined}>
        <g className={css ? "fish-tail-slow" : undefined} style={{ opacity: 0.5 }}>
          <g transform="rotate(-5 380 201) translate(8 -6)"><path d={tail} fill={`url(#${id}t)`} data-flow="tail" /></g>
        </g>
        <g className={css ? "fish-tail" : undefined}>
          <path d={tail} fill={`url(#${id}t)`} data-flow="tail" />
          <path d={wedges(384, 201, 600, 40, 366, 30, 17)} fill="#fff" fillOpacity="0.1" data-flow="tail" data-step="10" />
          <path d={rayLines(384, 201, 600, 40, 366, 30, 17)} stroke="#fff" strokeOpacity="0.3" strokeWidth="1.2" data-flow="tail" data-step="10" />
          <path d="M598,36 C626,120 634,282 600,368" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.8" data-flow="tail" />
          <path d={ring(545, 130, 9) + ring(560, 205, 12) + ring(540, 282, 9)} stroke={p.blush} strokeOpacity="0.85" strokeWidth="2.2" data-flow="rigid-tail" />
        </g>
        <g className={css ? "fish-dorsal" : undefined}>
          <path d={dorsal} fill={`url(#${id}f)`} data-flow="dorsal" />
          <path d={rayLines(236, 130, 376, 22, 150, 0, 9)} stroke="#fff" strokeOpacity="0.32" strokeWidth="1" data-flow="dorsal" data-step="10" />
          <path d="M230,129 C252,80 304,40 376,20" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" data-flow="dorsal" />
        </g>
        <path d={anal} fill={`url(#${id}f)`} data-flow="anal" />
        <path d={pelvic} fill={`url(#${id}f)`} opacity="0.8" data-flow="anal" />
        <path d={body} fill={`url(#${id}b)`} data-flow="body" />
        <g clipPath={`url(#${id}c)`}>
          <path d={scales(88, 392, 128, 276, 20, 14)} stroke="#fff" strokeOpacity="0.15" strokeWidth="1" data-flow="rigid" />
          <rect x="50" y="90" width="360" height="220" fill={`url(#${id}h)`} />
          <rect x="50" y="90" width="360" height="220" fill={`url(#${id}v)`} />
          <Glow cx={170} cy={150} rx={60} ry={22} fill={p.glow} opacity={0.4} id={id} />
          <Soft d="M96,176 C170,146 270,142 360,176" w={7} o={0.55} />
          <path d="M92,214 C170,224 280,220 380,200" stroke="#000" strokeOpacity="0.14" strokeWidth="3" data-flow="body" />
        </g>
        <Gill d="M152,160 C170,192 170,228 150,258" />
        <path d="M72,207 L96,212" stroke="#05161a" strokeWidth="3" strokeLinecap="round" data-flow="body" />
        <g className={css ? "fish-pectoral" : undefined}>
          <path d={pectoral} fill={`url(#${id}f)`} data-flow="pectoral" />
          <path d={rayLines(160, 216, 196, 262, 300, -8, 6)} stroke="#fff" strokeOpacity="0.3" strokeWidth="1" data-flow="pectoral" data-step="8" />
        </g>
        <Eye id={id} cx={118} cy={188} r={19} />
      </g>
    </svg>
  );
}

/* ================================================================================================
   Fancy goldfish
   ============================================================================================== */
const GOLD_RIG: Rig = {
  head: 88, tail: 618, attach: 388, amp: 11, whip: 16,
  dorsal: { base: 112, tip: 24, sway: 12 },
  anal: { base: 310, tip: 354, sway: 8 },
  pectoral: { x: 186, y: 240, deg: 16 },
};

export function Goldfish(props: FishProps) {
  const { className, label } = props;
  const motion = mode(props), css = motion === "css";
  const ref = useRig(motion, GOLD_RIG, props.speed);
  const id = useId().replace(/:/g, "");
  const body = "M88,218 C86,140 188,98 282,110 C354,120 394,170 394,218 C394,270 340,314 260,316 C160,318 90,288 88,218 Z";
  const lobeA = "M388,206 C432,150 500,86 590,66 C628,100 614,162 560,198 C520,224 460,228 388,220 Z";
  const lobeB = "M388,216 C440,224 520,240 566,270 C612,310 604,352 560,368 C490,342 430,292 388,228 Z";
  const lobeC = "M388,212 C470,192 560,176 612,198 C620,224 590,252 540,238 C480,228 430,224 388,222 Z";
  return (
    <svg ref={ref} viewBox="0 0 640 400" className={className} {...a11y(label)} fill="none">
      <defs>
        <Common id={id} />
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8480a" /><stop offset="0.45" stopColor="#ff8a1f" /><stop offset="1" stopColor="#ffd9a2" />
        </linearGradient>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff7a12" stopOpacity="0.95" /><stop offset="0.6" stopColor="#ffb25c" stopOpacity="0.7" /><stop offset="1" stopColor="#fff2df" stopOpacity="0.5" />
        </linearGradient>
        <clipPath id={`${id}c`}><path d={body} data-flow="body" /></clipPath>
      </defs>
      <g className={css ? "fish-body" : undefined}>
        <g className={css ? "fish-tail-slow" : undefined}>
          <path d={lobeA} fill={`url(#${id}t)`} data-flow="tail" />
          <path d={lobeB} fill={`url(#${id}t)`} opacity="0.9" data-flow="tail" />
          <path d={lobeC} fill={`url(#${id}t)`} opacity="0.8" data-flow="tail" />
          <path d={wedges(392, 216, 590, 72, 362, 26, 14)} fill="#fff" fillOpacity="0.12" data-flow="tail" data-step="10" />
          <path d={rayLines(392, 216, 590, 72, 362, 26, 14)} stroke="#fff" strokeOpacity="0.34" strokeWidth="1.2" data-flow="tail" data-step="10" />
          <path d="M590,66 C628,100 614,162 560,198 M566,270 C612,310 604,352 560,368" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.6" data-flow="tail" />
        </g>
        <g className={css ? "fish-dorsal" : undefined}>
          <path d="M214,112 C232,48 300,18 364,30 C352,82 342,112 330,134 C292,118 252,110 214,112 Z" fill={`url(#${id}t)`} data-flow="dorsal" />
          <path d={rayLines(222, 112, 364, 30, 134, 0, 8)} stroke="#fff" strokeOpacity="0.34" strokeWidth="1" data-flow="dorsal" data-step="10" />
        </g>
        <path d="M250,306 C268,340 316,356 360,350 C348,326 334,306 320,296 Z" fill={`url(#${id}t)`} data-flow="anal" />
        <path d={body} fill={`url(#${id}b)`} data-flow="body" />
        <g clipPath={`url(#${id}c)`}>
          <path d={scales(96, 400, 112, 318, 20, 15)} stroke="#fff" strokeOpacity="0.2" strokeWidth="1.1" data-flow="rigid" />
          <rect x="70" y="90" width="340" height="250" fill={`url(#${id}v)`} />
          <Glow cx={170} cy={130} rx={70} ry={28} fill="#fff" opacity={0.55} id={id} />
          <Glow cx={300} cy={272} rx={120} ry={40} fill="#fff" opacity={0.42} id={id} />
          <Soft d="M110,160 C190,126 300,130 372,176" w={8} o={0.6} />
        </g>
        <Gill d="M168,150 C190,196 190,254 164,296" />
        <g className={css ? "fish-pectoral" : undefined}>
          <path d="M178,236 C150,276 176,318 226,328 C238,286 220,254 198,236 Z" fill={`url(#${id}t)`} data-flow="pectoral" />
        </g>
        <path d="M90,226 L112,230" stroke="#7a1d00" strokeWidth="3" strokeLinecap="round" data-flow="body" />
        <Eye id={id} cx={136} cy={190} r={22} />
      </g>
    </svg>
  );
}

/* ================================================================================================
   Electric blue cichlid
   ============================================================================================== */
const CICHLID_RIG: Rig = {
  head: 60, tail: 616, attach: 478, amp: 8, whip: 9, lambda: 0.7,
  dorsal: { base: 112, tip: 62, sway: 6 },
  anal: { base: 306, tip: 352, sway: 6 },
  pectoral: { x: 196, y: 236, deg: 13 },
};

export function Cichlid(props: FishProps) {
  const { className, label } = props;
  const motion = mode(props), css = motion === "css";
  const ref = useRig(motion, CICHLID_RIG, props.speed);
  const id = useId().replace(/:/g, "");
  const body = "M60,218 C68,172 118,142 176,122 C236,100 332,94 410,130 C452,150 472,184 482,206 L482,230 C460,262 420,296 340,306 C250,316 170,300 112,272 C78,256 56,240 60,218 Z";
  const speckle = dots(Array.from({ length: 30 }, (_, i) => [120 + ((i * 53) % 330), 140 + ((i * 37) % 150)]));
  return (
    <svg ref={ref} viewBox="0 0 640 400" className={className} {...a11y(label)} fill="none">
      <defs>
        <Common id={id} />
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fe0ff" /><stop offset="0.4" stopColor="#1f93ff" /><stop offset="1" stopColor="#0a3aa0" />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2aa8ff" stopOpacity="0.9" /><stop offset="1" stopColor="#0a4fd0" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#00ffe0" stopOpacity="0.28" /><stop offset="0.5" stopColor="#00ffe0" stopOpacity="0" /><stop offset="1" stopColor="#a15bff" stopOpacity="0.26" />
        </linearGradient>
        <clipPath id={`${id}c`}><path d={body} data-flow="body" /></clipPath>
      </defs>
      <g className={css ? "fish-body" : undefined}>
        <g className={css ? "fish-tail" : undefined}>
          <path d="M478,208 C540,146 604,140 616,210 C604,282 540,286 478,230 Z" fill={`url(#${id}f)`} data-flow="tail" />
          <path d={wedges(482, 219, 616, 150, 280, 4, 14)} fill="#fff" fillOpacity="0.1" data-flow="tail" data-step="10" />
          <path d={rayLines(482, 219, 616, 150, 280, 4, 14)} stroke="#bfeaff" strokeOpacity="0.42" strokeWidth="1.2" data-flow="tail" data-step="10" />
          <path d="M478,208 C540,146 604,140 616,210 C604,282 540,286 478,230" stroke="#d9f4ff" strokeOpacity="0.65" strokeWidth="2" data-flow="tail" />
        </g>
        <g className={css ? "fish-dorsal" : undefined}>
          <path d="M184,120 C206,76 250,62 292,70 C340,60 400,70 474,142 C420,118 330,102 250,106 C226,108 204,112 184,120 Z" fill={`url(#${id}f)`} data-flow="dorsal" />
          <path d={rayLines(196, 116, 474, 70, 142, 0, 14)} stroke="#d9f4ff" strokeOpacity="0.36" strokeWidth="1" data-flow="dorsal" data-step="10" />
          <path d="M184,120 C206,76 250,62 292,70 C340,60 400,70 474,142" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" data-flow="dorsal" />
        </g>
        <path d="M290,308 C330,356 420,346 476,238 C430,280 370,300 290,308 Z" fill={`url(#${id}f)`} data-flow="anal" />
        <path d="M200,290 C196,330 214,360 238,372 C246,340 244,312 238,296 Z" fill={`url(#${id}f)`} data-flow="anal" />
        <path d={body} fill={`url(#${id}b)`} data-flow="body" />
        <g clipPath={`url(#${id}c)`}>
          {[190, 250, 310, 370, 430].map((x, i) => (
            <path key={x} d={`M${x},90 C${x + 22},170 ${x - 14},230 ${x + 8},320`} stroke="#041a5c" strokeOpacity={0.2 - i * 0.02} strokeWidth="30" data-flow="body" />
          ))}
          <path d={scales(70, 486, 104, 312, 20, 14)} stroke="#d9f4ff" strokeOpacity="0.14" strokeWidth="1" data-flow="rigid" />
          <path d={speckle} stroke="#c9f6ff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" data-flow="rigid" />
          <rect x="40" y="80" width="460" height="250" fill={`url(#${id}h)`} />
          <rect x="40" y="80" width="460" height="250" fill={`url(#${id}v)`} />
          <Soft d="M92,190 C190,128 330,118 440,168" w={9} o={0.55} />
        </g>
        <Gill d="M172,186 C190,214 190,258 172,282" />
        <path d="M62,226 C74,232 88,234 104,232" stroke="#031a5a" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" data-flow="body" />
        <g className={css ? "fish-pectoral" : undefined}>
          <path d="M190,230 C160,262 176,306 234,318 C246,282 226,248 208,230 Z" fill={`url(#${id}f)`} data-flow="pectoral" />
        </g>
        <Eye id={id} cx={116} cy={188} r={20} iris="#e8a23a" />
      </g>
    </svg>
  );
}

/* ================================================================================================
   Swordtail (livebearer)
   ============================================================================================== */
const SWORD = {
  flame: { body: ["#c92a12", "#ff6a2f", "#ffd9a8"], stripe: "#7bd96a" },
  lemon: { body: ["#d98a00", "#ffc928", "#fff3b8"], stripe: "#ff5a36" },
  ruby: { body: ["#7a0a2c", "#e0368c", "#ffd0e4"], stripe: "#f5f7f5" },
} as const;

const SWORD_RIG: Rig = {
  head: 70, tail: 632, attach: 380, amp: 13, whip: 13,
  dorsal: { base: 152, tip: 100, sway: 8 },
  anal: { base: 250, tip: 286, sway: 6 },
  pectoral: { x: 162, y: 216, deg: 14 },
};

export function Swordtail(props: FishProps) {
  const { className, variant = "flame", label } = props;
  const motion = mode(props), css = motion === "css";
  const ref = useRig(motion, SWORD_RIG, props.speed);
  const id = useId().replace(/:/g, "");
  const p = SWORD[variant as keyof typeof SWORD] ?? SWORD.flame;
  const body = "M70,202 C92,166 150,148 232,150 C300,152 350,174 382,196 L382,210 C350,234 300,252 232,252 C150,252 92,238 70,202 Z";
  return (
    <svg ref={ref} viewBox="0 0 640 400" className={className} {...a11y(label)} fill="none">
      <defs>
        <Common id={id} />
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.body[0]} /><stop offset="0.5" stopColor={p.body[1]} /><stop offset="1" stopColor={p.body[2]} />
        </linearGradient>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={p.body[1]} stopOpacity="0.95" /><stop offset="1" stopColor={p.body[0]} stopOpacity="0.55" />
        </linearGradient>
        <clipPath id={`${id}c`}><path d={body} data-flow="body" /></clipPath>
      </defs>
      <g className={css ? "fish-body" : undefined}>
        <g className={css ? "fish-tail" : undefined}>
          <path d="M380,198 C430,160 486,138 520,150 C530,176 522,198 504,206 C460,208 420,206 380,204 Z" fill={`url(#${id}t)`} data-flow="tail" />
          <path d="M380,204 C430,208 480,218 516,246 C500,262 470,262 440,246 L632,262 L434,232 C410,220 392,212 380,208 Z" fill={`url(#${id}t)`} data-flow="tail" />
          <path d="M440,238 L632,262" stroke="#16100a" strokeWidth="3.4" strokeLinecap="round" data-flow="tail" data-step="8" />
          <path d="M520,150 C530,176 522,198 504,206" stroke="#16100a" strokeOpacity="0.7" strokeWidth="2.4" data-flow="tail" />
          <path d={rayLines(382, 202, 520, 150, 204, 6, 7)} stroke="#fff" strokeOpacity="0.3" strokeWidth="1" data-flow="tail" data-step="8" />
        </g>
        <g className={css ? "fish-dorsal" : undefined}>
          <path d="M238,152 C262,114 300,96 340,102 C336,128 330,150 322,168 C294,158 266,154 238,152 Z" fill={`url(#${id}t)`} data-flow="dorsal" />
        </g>
        <path d="M262,250 C282,274 312,284 340,284 C332,266 322,254 312,242 Z" fill={`url(#${id}t)`} data-flow="anal" />
        <path d={body} fill={`url(#${id}b)`} data-flow="body" />
        <g clipPath={`url(#${id}c)`}>
          <path d={scales(80, 386, 152, 252, 16, 11)} stroke="#fff" strokeOpacity="0.16" strokeWidth="1" data-flow="rigid" />
          <rect x="50" y="130" width="360" height="140" fill={`url(#${id}v)`} />
          <path d="M84,200 C170,196 290,200 380,203" stroke={p.stripe} strokeOpacity="0.9" strokeWidth="9" strokeLinecap="round" data-flow="body" />
          <path d="M84,200 C170,196 290,200 380,203" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" data-flow="body" />
          <Soft d="M96,176 C170,158 280,160 360,186" w={6} o={0.55} />
        </g>
        <Gill d="M150,166 C164,188 164,214 150,238" />
        <g className={css ? "fish-pectoral" : undefined}>
          <path d="M156,212 C140,238 156,264 190,270 C196,246 188,226 172,212 Z" fill={`url(#${id}t)`} data-flow="pectoral" />
        </g>
        <Eye id={id} cx={112} cy={188} r={14} />
      </g>
    </svg>
  );
}

/* ================================================================================================
   Angelfish
   ============================================================================================== */
const ANGEL_RIG: Rig = {
  head: 196, tail: 580, attach: 440, amp: 7, whip: 10, lambda: 0.6,
  dorsal: { base: 108, tip: 10, sway: 10 },
  anal: { base: 306, tip: 392, sway: 10 },
  pectoral: { x: 246, y: 216, deg: 12 },
};

export function Angelfish(props: FishProps) {
  const { className, label } = props;
  const motion = mode(props), css = motion === "css";
  const ref = useRig(motion, ANGEL_RIG, props.speed);
  const id = useId().replace(/:/g, "");
  const body = "M196,206 C204,150 262,104 330,100 C402,104 446,160 452,206 C446,252 402,306 330,312 C262,308 204,262 196,206 Z";
  return (
    <svg ref={ref} viewBox="0 0 640 400" className={className} {...a11y(label)} fill="none">
      <defs>
        <Common id={id} />
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f6e7b8" /><stop offset="0.5" stopColor="#e7f1f2" /><stop offset="1" stopColor="#9fb9c1" />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9eef2" stopOpacity="0.8" /><stop offset="1" stopColor="#7fa9b6" stopOpacity="0.25" />
        </linearGradient>
        <clipPath id={`${id}c`}><path d={body} data-flow="body" /></clipPath>
      </defs>
      <g className={css ? "fish-body" : undefined}>
        <g className={css ? "fish-tail" : undefined}>
          <path d="M440,192 C490,160 540,150 580,160 C566,190 566,222 580,252 C540,262 490,252 440,222 Z" fill={`url(#${id}f)`} data-flow="tail" />
          <path d={rayLines(446, 207, 580, 160, 252, 4, 11)} stroke="#fff" strokeOpacity="0.42" strokeWidth="1" data-flow="tail" data-step="8" />
        </g>
        <g className={css ? "fish-dorsal" : undefined}>
          <path d="M290,108 C320,60 370,26 430,10 C420,56 410,100 398,128 C360,114 326,108 290,108 Z" fill={`url(#${id}f)`} data-flow="dorsal" />
          <path d={rayLines(300, 110, 430, 10, 128, 0, 9)} stroke="#fff" strokeOpacity="0.42" strokeWidth="1" data-flow="dorsal" data-step="10" />
        </g>
        <path d="M290,306 C322,352 372,382 432,392 C420,346 410,308 398,284 C360,296 326,304 290,306 Z" fill={`url(#${id}f)`} data-flow="anal" />
        <path d="M262,288 C244,330 226,362 214,392 M278,296 C264,336 252,366 246,396" stroke="#cfe3e6" strokeOpacity="0.8" strokeWidth="2.4" strokeLinecap="round" data-flow="anal" data-step="8" />
        <path d={body} fill={`url(#${id}b)`} data-flow="body" />
        <g clipPath={`url(#${id}c)`}>
          <path d="M246,60 C268,150 244,250 262,352" stroke="#0a1114" strokeOpacity="0.8" strokeWidth="26" data-flow="body" />
          <path d="M338,60 C356,150 330,250 350,352" stroke="#0a1114" strokeOpacity="0.62" strokeWidth="24" data-flow="body" />
          <path d="M416,60 C428,150 410,250 424,352" stroke="#0a1114" strokeOpacity="0.4" strokeWidth="20" data-flow="body" />
          <path d={scales(190, 456, 104, 312, 16, 12)} stroke="#fff" strokeOpacity="0.16" strokeWidth="1" data-flow="rigid" />
          <rect x="180" y="90" width="290" height="240" fill={`url(#${id}v)`} />
          <Glow cx={320} cy={150} rx={110} ry={30} fill="#fff" opacity={0.45} id={id} />
        </g>
        <Gill d="M262,150 C282,190 282,236 262,270" />
        <g className={css ? "fish-pectoral" : undefined}>
          <path d="M240,214 C220,236 228,264 252,274 C262,252 258,230 250,214 Z" fill={`url(#${id}f)`} data-flow="pectoral" />
        </g>
        <Eye id={id} cx={236} cy={184} r={15} iris="#e8742a" />
      </g>
    </svg>
  );
}

/* ================================================================================================
   Tetra (small school fish)
   ============================================================================================== */
const TETRA_RIG: Rig = { head: 24, tail: 226, attach: 170, amp: 5, whip: 6, freq: 1.8 };

export function Tetra(props: FishProps) {
  const { className, label } = props;
  const motion = mode(props), css = motion === "css";
  const ref = useRig(motion, TETRA_RIG, props.speed);
  const id = useId().replace(/:/g, "");
  return (
    <svg ref={ref} viewBox="0 0 240 120" className={className} {...a11y(label)} fill="none">
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c3d63" /><stop offset="0.55" stopColor="#8fd3ff" /><stop offset="1" stopColor="#f2fbff" />
        </linearGradient>
      </defs>
      <g className={css ? "fish-body" : undefined}>
        <g className={css ? "fish-tail" : undefined}>
          <path d="M168,60 C196,36 214,34 224,40 C216,56 216,64 224,80 C214,86 196,84 168,64 Z" fill="#ff6a4d" opacity="0.8" data-flow="tail" />
        </g>
        <path d="M24,60 C34,42 70,34 106,36 C140,38 164,50 174,60 C164,72 140,84 106,84 C70,86 34,78 24,60 Z" fill={`url(#${id}b)`} data-flow="body" />
        <path d="M118,62 C140,64 160,62 172,60 C160,72 140,82 118,84 Z" fill="#ff3b3b" opacity="0.9" data-flow="body" />
        <path d="M40,56 C80,48 120,50 168,58" stroke="#3ee7ff" strokeWidth="5" strokeLinecap="round" data-flow="body" />
        <path d="M40,56 C80,48 120,50 168,58" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" data-flow="body" />
        <g data-flow="anchor" data-ax="46">
          <circle cx="46" cy="56" r="6.5" fill="#fff" />
          <circle cx="46" cy="56" r="4" fill="#06100f" />
        </g>
      </g>
    </svg>
  );
}

export type FishKind = "guppy" | "goldfish" | "cichlid" | "swordtail" | "angelfish" | "tetra";

export function Fish({ kind, ...rest }: FishProps & { kind: FishKind }) {
  switch (kind) {
    case "goldfish": return <Goldfish {...rest} />;
    case "cichlid": return <Cichlid {...rest} />;
    case "swordtail": return <Swordtail {...rest} />;
    case "angelfish": return <Angelfish {...rest} />;
    case "tetra": return <Tetra {...rest} />;
    default: return <Guppy {...rest} />;
  }
}
