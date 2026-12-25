import { useId } from "react";

/**
 * Deterministic pseudo-random generator.
 * Produces identical results on server and client.
 */
const rnd = (seed: number): number => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Round values to avoid floating-point serialization differences. */
const round = (value: number, precision = 4): number => {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
};

const format = (value: number): string => {
  return String(round(value));
};

type KelpProps = {
  className?: string;
  blades?: number;
  seed?: number;
  tone?: "deep" | "bright";
  animate?: boolean;
};

/**
 * Vallisneria-style underwater plants.
 * Fills a 400x400 SVG box, rooted at the bottom.
 */
export function Kelp({
  className,
  blades = 9,
  seed = 1,
  tone = "deep",
  animate = true,
}: KelpProps) {
  const id = useId().replace(/:/g, "");

  const stops =
    tone === "bright"
      ? ["#0b6b55", "#3fd08a", "#b8ff9a"]
      : ["#0a2b29", "#14614f", "#2f9a74"];

  const safeBlades = Math.max(1, Math.min(30, Math.floor(blades)));

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <linearGradient
          id={id}
          x1="0"
          y1="1"
          x2="0"
          y2="0"
        >
          <stop offset="0" stopColor={stops[0]} />
          <stop offset="0.6" stopColor={stops[1]} />
          <stop offset="1" stopColor={stops[2]} />
        </linearGradient>
      </defs>

      {Array.from({ length: safeBlades }, (_, i) => {
        const bx =
          24 +
          (352 / Math.max(safeBlades - 1, 1)) * i +
          (rnd(seed + i) - 0.5) * 22;

        const h = 190 + rnd(seed * 3 + i) * 190;
        const ds = (rnd(seed * 7 + i) - 0.5) * 110;

        const tx = bx + ds;
        const ty = 400 - h;
        const w = 6 + rnd(seed + i * 2) * 5;

        const d = [
          `M${format(bx - w)},402`,
          `C${format(bx - w * 1.3)},${format(400 - h * 0.35)}`,
          `${format(bx + ds * 0.6 - 6)},${format(400 - h * 0.7)}`,
          `${format(tx)},${format(ty)}`,
          `C${format(bx + ds * 0.6 + 6)},${format(400 - h * 0.7)}`,
          `${format(bx + w * 1.3)},${format(400 - h * 0.35)}`,
          `${format(bx + w)},402 Z`,
        ].join(" ");

        const duration = round(5 + rnd(seed + i * 5) * 4, 3);
        const delay = round(-rnd(seed + i * 9) * 6, 3);
        const opacity = round(0.78 + rnd(seed + i) * 0.22, 4);

        return (
          <path
            key={i}
            d={d}
            fill={`url(#${id})`}
            className={animate ? "plant-sway" : undefined}
            style={
              animate
                ? {
                    animationDuration: `${duration}s`,
                    animationDelay: `${delay}s`,
                  }
                : undefined
            }
            opacity={opacity}
          />
        );
      })}
    </svg>
  );
}