/** Layered, slowly drifting water surface that melts one section into the next. */
export function WaveDivider({ fill = "#080e12", className = "" }: { fill?: string; className?: string }) {
  const layer = (opacity: number, seconds: number, height: number) => (
    <svg
      viewBox="0 0 2880 120"
      preserveAspectRatio="none"
      className="fx-wave absolute bottom-0 left-0 block max-w-none"
      style={{ width: "200%", height, opacity, ["--wd" as string]: `${seconds}s` }}
    >
      <path
        d="M0,60 C240,20 480,100 720,60 C960,20 1200,100 1440,60 C1680,20 1920,100 2160,60 C2400,20 2640,100 2880,60 V120 H0 Z"
        fill={fill}
      />
    </svg>
  );
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 h-[90px] overflow-hidden ${className}`}>
      {layer(0.3, 32, 90)}
      {layer(0.55, 23, 68)}
      {layer(1, 17, 44)}
    </div>
  );
}
