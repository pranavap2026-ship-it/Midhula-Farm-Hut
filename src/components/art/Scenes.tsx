import { useId, type ReactNode } from "react";
import { Angelfish, Cichlid, Goldfish, Guppy, Swordtail, Tetra } from "./Fish";
import { Kelp } from "./Plants";

export type SceneKind =
  | "guppy" | "goldfish" | "cichlid" | "livebearers" | "angelfish" | "tetras"
  | "tanks" | "bag" | "products" | "macro" | "dispatch";

type PlaceProps = { x: number; y: number; w: number; ratio?: number; flip?: boolean; opacity?: number; blur?: number; children: ReactNode };

/** Positions a fish (or any nested svg) inside the 800x800 scene canvas. */
function Place({ x, y, w, ratio = 1.6, flip, opacity = 1, blur, children }: PlaceProps) {
  return (
    <g
      transform={flip ? `translate(${x + w} ${y}) scale(-1 1)` : `translate(${x} ${y})`}
      opacity={opacity}
      style={blur ? { filter: `blur(${blur}px)` } : undefined}
    >
      <svg width={w} height={w / ratio} overflow="visible">{children}</svg>
    </g>
  );
}

function Plant({ x, y, size, seed, tone = "deep", blades = 9 }: { x: number; y: number; size: number; seed: number; tone?: "deep" | "bright"; blades?: number }) {
  return (
    <svg x={x} y={y} width={size} height={size} overflow="visible">
      <Kelp seed={seed} tone={tone} blades={blades} />
    </svg>
  );
}

function Bubbles({ items }: { items: Array<[number, number, number]> }) {
  return (
    <g fill="none" stroke="#9ce9d9" strokeOpacity="0.45">
      {items.map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} strokeWidth="1.5" />
          <circle cx={cx - r * 0.35} cy={cy - r * 0.35} r={r * 0.22} fill="#fff" fillOpacity="0.6" stroke="none" />
        </g>
      ))}
    </g>
  );
}

function Water({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12827c" />
          <stop offset="0.45" stopColor="#0a3d42" />
          <stop offset="1" stopColor="#051216" />
        </linearGradient>
        <radialGradient id={`${id}l`} cx="0.5" cy="0" r="0.85">
          <stop offset="0" stopColor="#9ce9d9" stopOpacity="0.5" />
          <stop offset="1" stopColor="#9ce9d9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6fff4" stopOpacity="0.5" />
          <stop offset="1" stopColor="#d6fff4" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}d`} cx="0.5" cy="0.2" r="0.8">
          <stop offset="0" stopColor="#24413c" />
          <stop offset="1" stopColor="#0a1614" />
        </radialGradient>
      </defs>
      <rect width="800" height="800" fill={`url(#${id}w)`} />
      <rect width="800" height="800" fill={`url(#${id}l)`} />
      <g fill={`url(#${id}s)`} opacity="0.5">
        <polygon points="90,0 190,0 430,800 150,800" />
        <polygon points="330,0 390,0 640,800 470,800" />
        <polygon points="560,0 650,0 800,640 800,800 700,800" />
      </g>
      <ellipse cx="400" cy="835" rx="640" ry="120" fill={`url(#${id}d)`} />
    </>
  );
}

export function Scene({ kind, className, live = false }: { kind: SceneKind; className?: string; live?: boolean }) {
  const m = live ? "swim" : "css";
  const id = useId().replace(/:/g, "");
  const wrap = (children: ReactNode) => (
    <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {children}
    </svg>
  );

  switch (kind) {
    case "guppy":
      return wrap(
        <>
          <Water id={id} />
          <Place x={90} y={70} w={110} ratio={2} flip opacity={0.45} blur={1.5}><Tetra /></Place>
          <Place x={600} y={110} w={90} ratio={2} opacity={0.35} blur={2}><Tetra /></Place>
          <Plant x={-90} y={400} size={440} seed={3} />
          <Plant x={470} y={430} size={400} seed={8} />
          <Place x={50} y={190} w={720}><Guppy variant="azure" motion={m} /></Place>
          <Bubbles items={[[150, 300, 9], [180, 240, 5], [660, 330, 7], [700, 270, 4]]} />
        </>,
      );
    case "goldfish":
      return wrap(
        <>
          <Water id={id} />
          <Place x={380} y={110} w={300} flip opacity={0.4} blur={2.5}><Goldfish /></Place>
          <Plant x={-60} y={430} size={420} seed={5} tone="bright" />
          <Plant x={480} y={460} size={380} seed={11} />
          <Place x={60} y={210} w={700}><Goldfish motion={m} /></Place>
          <Bubbles items={[[130, 330, 8], [690, 300, 6], [640, 200, 4]]} />
        </>,
      );
    case "cichlid":
      return wrap(
        <>
          <Water id={id} />
          <g fill="#0b1d1f">
            <ellipse cx="170" cy="770" rx="170" ry="70" />
            <ellipse cx="660" cy="790" rx="190" ry="60" />
          </g>
          <Plant x={540} y={420} size={420} seed={14} />
          <Place x={40} y={190} w={720}><Cichlid motion={m} /></Place>
          <Plant x={-80} y={470} size={360} seed={2} tone="bright" />
          <Bubbles items={[[640, 160, 8], [680, 220, 5], [110, 360, 6]]} />
        </>,
      );
    case "livebearers":
      return wrap(
        <>
          <Water id={id} />
          <Plant x={-70} y={440} size={400} seed={9} />
          <Plant x={500} y={450} size={400} seed={6} tone="bright" />
          <Place x={60} y={120} w={470}><Swordtail variant="flame" /></Place>
          <Place x={290} y={340} w={440} flip><Swordtail variant="lemon" /></Place>
          <Place x={90} y={500} w={330} opacity={0.85}><Swordtail variant="ruby" /></Place>
          <Bubbles items={[[700, 180, 8], [740, 240, 4], [120, 360, 6]]} />
        </>,
      );
    case "angelfish":
      return wrap(
        <>
          <Water id={id} />
          <Plant x={-60} y={380} size={470} seed={21} blades={7} />
          <Plant x={460} y={380} size={470} seed={17} blades={7} tone="bright" />
          <Place x={380} y={60} w={330} flip opacity={0.6} blur={1.5}><Angelfish /></Place>
          <Place x={40} y={150} w={700}><Angelfish motion={m} /></Place>
          <Bubbles items={[[690, 330, 8], [650, 410, 5]]} />
        </>,
      );
    case "tetras":
      return wrap(
        <>
          <Water id={id} />
          <Plant x={-100} y={330} size={520} seed={31} blades={11} tone="bright" />
          <Plant x={380} y={340} size={520} seed={33} blades={11} />
          {[
            [120, 180, 190, false, 0.95], [330, 120, 170, false, 1], [520, 210, 200, false, 0.9],
            [220, 320, 160, false, 0.85], [430, 360, 190, false, 1], [600, 140, 120, false, 0.6],
            [90, 470, 140, false, 0.7], [560, 470, 150, false, 0.8], [330, 520, 120, false, 0.55],
          ].map(([x, y, w, f, o], i) => (
            <Place key={i} x={x as number} y={y as number} w={w as number} ratio={2} flip={f as boolean} opacity={o as number}><Tetra /></Place>
          ))}
          <Bubbles items={[[700, 400, 7], [60, 300, 5]]} />
        </>,
      );
    case "tanks":
      return wrap(
        <>
          <defs>
            <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0f1d20" /><stop offset="1" stopColor="#060d0f" />
            </linearGradient>
            <linearGradient id={`${id}q`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#25c2b4" /><stop offset="1" stopColor="#0a4a50" />
            </linearGradient>
            <filter id={`${id}g`}><feGaussianBlur stdDeviation="6" /></filter>
          </defs>
          <rect width="800" height="800" fill={`url(#${id}r)`} />
          {[0, 1].map((r) =>
            [0, 1, 2].map((c) => {
              const x = 112 + c * 198;
              const y = 130 + r * 300;
              const kinds = [<Tetra key="a" />, <Guppy key="b" variant="sunset" />, <Goldfish key="c" />, <Swordtail key="d" />, <Tetra key="e" />, <Guppy key="f" variant="emerald" />];
              return (
                <g key={`${r}${c}`}>
                  <rect x={x - 8} y={y - 26} width={184} height={14} rx="3" fill="#e8fffa" opacity="0.9" filter={`url(#${id}g)`} />
                  <svg x={x} y={y} width={168} height={230} overflow="hidden">
                    <rect width="168" height="230" rx="5" fill={`url(#${id}q)`} />
                    <rect y="196" width="168" height="34" fill="#1a2b27" opacity="0.9" />
                    <Plant x={c % 2 ? 6 : 40} y={80} size={130} seed={r * 3 + c + 40} blades={5} tone="bright" />
                    <Place x={20 + ((r + c) % 2) * 18} y={60 + c * 16} w={r === 0 ? 84 : 98} ratio={r === 0 && c !== 1 ? 2 : 1.6}>
                      {kinds[r * 3 + c]}
                    </Place>
                    <rect x="6" y="6" width="12" height="218" fill="#fff" opacity="0.1" />
                  </svg>
                  <rect x={x} y={y} width={168} height={230} rx="5" fill="none" stroke="#9ce9d9" strokeOpacity="0.4" strokeWidth="2" />
                  <rect x={x - 6} y={y + 236} width={180} height={10} fill="#223338" />
                </g>
              );
            }),
          )}
          <rect x="40" y="720" width="720" height="14" fill="#1b2c30" />
          <rect x="60" y="734" width="16" height="66" fill="#142226" /><rect x="724" y="734" width="16" height="66" fill="#142226" />
        </>,
      );
    case "bag":
      return wrap(
        <>
          <defs>
            <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1b2d30" /><stop offset="1" stopColor="#070f11" />
            </linearGradient>
            <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7bf0e0" stopOpacity="0.55" /><stop offset="1" stopColor="#08626a" stopOpacity="0.8" />
            </linearGradient>
            <radialGradient id={`${id}h`} cx="0.5" cy="0.35" r="0.6">
              <stop offset="0" stopColor="#9ce9d9" stopOpacity="0.28" /><stop offset="1" stopColor="#9ce9d9" stopOpacity="0" />
            </radialGradient>
            <clipPath id={`${id}k`}><path d="M365,170 L435,170 C470,230 566,260 566,410 C566,550 524,650 400,660 C276,650 234,550 234,410 C234,260 330,230 365,170 Z" /></clipPath>
          </defs>
          <rect width="800" height="800" fill={`url(#${id}p)`} />
          <rect width="800" height="800" fill={`url(#${id}h)`} />
          <ellipse cx="400" cy="690" rx="230" ry="34" fill="#000" opacity="0.5" />
          <path d="M365,170 L435,170 C470,230 566,260 566,410 C566,550 524,650 400,660 C276,650 234,550 234,410 C234,260 330,230 365,170 Z" fill="#9ce9d9" fillOpacity="0.07" stroke="#c9f5ee" strokeOpacity="0.45" strokeWidth="2.5" />
          <g clipPath={`url(#${id}k)`}>
            <rect x="200" y="292" width="400" height="400" fill={`url(#${id}a)`} />
            <path d="M200,292 C280,278 330,306 400,292 C470,278 520,306 600,292" stroke="#d6fff4" strokeOpacity="0.8" strokeWidth="3" fill="none" />
            <Place x={258} y={390} w={290}><Guppy variant="sunset" /></Place>
            <rect x="262" y="180" width="26" height="470" fill="#fff" opacity="0.14" transform="rotate(8 262 180)" />
          </g>
          <rect x="361" y="172" width="78" height="16" rx="8" fill="#d7b56d" />
          <rect x="361" y="196" width="78" height="10" rx="5" fill="#d7b56d" opacity="0.75" />
          <Bubbles items={[[330, 560, 8], [470, 520, 5], [455, 590, 6]]} />
        </>,
      );
    case "products":
      return wrap(
        <>
          <defs>
            <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1a2c30" /><stop offset="1" stopColor="#070f11" />
            </linearGradient>
            <linearGradient id={`${id}j`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#9ce9d9" stopOpacity="0.28" /><stop offset="0.3" stopColor="#9ce9d9" stopOpacity="0.1" />
              <stop offset="1" stopColor="#9ce9d9" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <rect width="800" height="800" fill={`url(#${id}p)`} />
          <ellipse cx="400" cy="705" rx="320" ry="40" fill="#000" opacity="0.45" />
          <Plant x={450} y={360} size={360} seed={44} tone="bright" blades={8} />
          <rect x="250" y="290" width="240" height="410" rx="34" fill={`url(#${id}j)`} stroke="#c9f5ee" strokeOpacity="0.45" strokeWidth="2.5" />
          <rect x="268" y="236" width="204" height="62" rx="10" fill="#d7b56d" />
          <path d="M268,262 H472 M268,278 H472" stroke="#8a6c2c" strokeOpacity="0.5" />
          <rect x="278" y="420" width="184" height="140" rx="12" fill="#f5f7f5" opacity="0.94" />
          <path d="M306,490 C320,468 350,466 368,484 L388,468 C384,484 384,498 388,512 L368,496 C350,514 320,512 306,490 Z" fill="#00b8a9" />
          <path d="M304,540 H436 M304,522 H400" stroke="#123c37" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
          <g fill="#d7b56d" opacity="0.8">
            {Array.from({ length: 36 }, (_, i) => (
              <circle key={i} cx={282 + ((i * 41) % 170)} cy={580 + ((i * 29) % 100)} r={4 + (i % 3)} />
            ))}
          </g>
          <circle cx="170" cy="560" r="86" fill="none" stroke="#c9d3d6" strokeOpacity="0.75" strokeWidth="6" />
          <path d="M170,560 m-86,0 a86,86 0 0 1 172,0" fill="#c9d3d6" fillOpacity="0.08" />
          <path d="M110,620 L24,780" stroke="#c9d3d6" strokeOpacity="0.8" strokeWidth="9" strokeLinecap="round" />
        </>,
      );
    case "macro":
      return wrap(
        <>
          <Water id={id} />
          <g transform="translate(-800 -80) scale(2.4)">
            <svg width="640" height="400" overflow="visible"><Guppy variant="royal" /></svg>
          </g>
          <Bubbles items={[[120, 150, 10], [90, 210, 5]]} />
        </>,
      );
    case "dispatch":
      return wrap(
        <>
          <defs>
            <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#192a2d" /><stop offset="1" stopColor="#070f11" />
            </linearGradient>
          </defs>
          <rect width="800" height="800" fill={`url(#${id}p)`} />
          <ellipse cx="400" cy="690" rx="340" ry="40" fill="#000" opacity="0.5" />
          <g>
            <polygon points="110,420 190,360 520,360 440,420" fill="#f7faf9" />
            <rect x="110" y="420" width="330" height="250" fill="#dfe7e6" />
            <polygon points="440,420 520,360 520,610 440,670" fill="#bcc8c7" />
            <rect x="250" y="420" width="50" height="250" fill="#d7b56d" opacity="0.9" />
            <polygon points="250,420 270,360 320,360 300,420" fill="#d7b56d" opacity="0.9" />
            <rect x="130" y="590" width="96" height="58" rx="4" fill="#f5f7f5" />
            <path d="M142,606 H212 M142,620 H190 M142,634 H204" stroke="#123c37" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
          </g>
          <g>
            <polygon points="470,520 520,484 690,484 640,520" fill="#f7faf9" />
            <rect x="470" y="520" width="170" height="150" fill="#e3ebea" />
            <polygon points="640,520 690,484 690,634 640,670" fill="#bcc8c7" />
            <rect x="534" y="520" width="30" height="150" fill="#d7b56d" opacity="0.9" />
          </g>
          <path d="M608,250 L650,250 C672,290 724,300 724,380 C724,452 700,490 629,494 C558,490 534,452 534,380 C534,300 586,290 608,250 Z" fill="#9ce9d9" fillOpacity="0.14" stroke="#c9f5ee" strokeOpacity="0.5" strokeWidth="2" transform="translate(-60 -40) scale(0.9)" />
          <rect x="522" y="206" width="44" height="10" rx="5" fill="#d7b56d" />
        </>,
      );
    default:
      return null;
  }
}
