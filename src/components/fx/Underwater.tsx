import { useId } from "react";

const RAYS = [
  { left: 4, w: 150, r: 14, o: 0.5, dx: 30, delay: 0 },
  { left: 19, w: 70, r: 10, o: 0.42, dx: -20, delay: -3 },
  { left: 34, w: 190, r: 16, o: 0.34, dx: 26, delay: -6 },
  { left: 52, w: 90, r: 11, o: 0.5, dx: -28, delay: -2 },
  { left: 68, w: 170, r: 15, o: 0.38, dx: 22, delay: -8 },
  { left: 85, w: 80, r: 9, o: 0.46, dx: -18, delay: -5 },
];

/**
 * Atmosphere layer: slanted light rays from the surface and drifting caustic light.
 * Pure CSS/SVG (no JS), compositor-friendly transforms only.
 */
export function Underwater({ className = "", caustics = true, rays = true }: { className?: string; caustics?: boolean; rays?: boolean }) {
  const id = useId().replace(/:/g, "");
  const lines = Array.from({ length: 21 }, (_, i) => (i === 10 ? 1 : i === 9 || i === 11 ? 0.35 : 0)).join(" ");
  const filter = (suffix: string, seed: number, freq: string) => (
    <filter id={`${id}${suffix}`} filterUnits="userSpaceOnUse" x="0" y="0" width="1200" height="800" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={3} seed={seed} />
      <feColorMatrix type="matrix" values="0 0 0 0 0.62  0 0 0 0 0.95  0 0 0 0 0.88  1 0 0 0 0" />
      <feComponentTransfer>
        <feFuncA type="table" tableValues={lines} />
      </feComponentTransfer>
    </filter>
  );
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {rays && (
        <div className="absolute inset-x-0 -top-[8%] h-[96%]">
          {RAYS.map((r, i) => (
            <span
              key={i}
              className="fx-ray absolute top-0 block h-full mix-blend-screen"
              style={{
                left: `${r.left}%`,
                width: r.w,
                background: "linear-gradient(180deg, rgba(156,233,217,0.55), rgba(156,233,217,0.12) 45%, rgba(156,233,217,0) 85%)",
                filter: "blur(16px)",
                animationDelay: `${r.delay}s`,
                ["--r" as string]: `${r.r}deg`,
                ["--o" as string]: r.o,
                ["--dx" as string]: `${r.dx}px`,
              }}
            />
          ))}
        </div>
      )}
      {caustics && (
        <>
          <svg className="fx-caustic-a absolute max-w-none left-[-25%] top-[-15%] h-[130%] w-[150%] opacity-[0.13] mix-blend-screen" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
            <defs>{filter("a", 7, "0.009 0.015")}</defs>
            <rect width="1200" height="800" filter={`url(#${id}a)`} />
          </svg>
          <svg className="fx-caustic-b absolute max-w-none left-[-25%] top-[-15%] h-[130%] w-[150%] opacity-[0.08] mix-blend-screen" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
            <defs>{filter("b", 21, "0.013 0.022")}</defs>
            <rect width="1200" height="800" filter={`url(#${id}b)`} />
          </svg>
        </>
      )}
    </div>
  );
}
