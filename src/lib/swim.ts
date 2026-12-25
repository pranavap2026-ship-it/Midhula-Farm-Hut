/**
 * Procedural swimming.
 *
 * Instead of rotating rigid shapes, every tagged shape in a fish SVG is sampled into points once,
 * then warped each frame by a travelling wave that grows toward the tail. Body, fins, tail,
 * scales and highlights all share one warp, so the fish bends as a single animal.
 *
 * Tag shapes with data-flow = body | tail | dorsal | anal | pectoral | anchor.
 * "anchor" (eyes, soft glows) are translated by the wave at their centre (data-ax / data-ay).
 */
export type Rig = {
  head: number; // x of the nose
  tail: number; // x of the tail tip
  attach: number; // x where the tail joins the body
  amp: number; // wave amplitude at the tail (viewBox units)
  whip: number; // extra lagging motion of the tail fan
  lambda?: number; // wavelengths along the body
  freq?: number; // beats per second
  dorsal?: { base: number; tip: number; sway: number };
  anal?: { base: number; tip: number; sway: number };
  pectoral?: { x: number; y: number; deg: number };
};

type Sub = { pts: Float32Array; closed: boolean };
type Shape = { el: SVGGraphicsElement; flow: string; subs: Sub[]; ax: number; ay: number; arcs?: Float32Array; rest?: string[] };

const TAU = Math.PI * 2;
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const r1 = (v: number) => Math.round(v * 10) / 10;

class Swimmer {
  private shapes: Shape[] = [];
  private ready = false;
  private phase0 = Math.random();
  last = 0;
  constructor(private svg: SVGSVGElement, private rig: Rig, private speed: number) {}

  private sample() {
    const svg = this.svg;
    const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
    svg.appendChild(probe);
    svg.querySelectorAll<SVGGraphicsElement>("[data-flow]").forEach((el) => {
      const flow = el.getAttribute("data-flow") || "body";
      if (el.tagName === "path" && (flow === "rigid" || flow === "rigid-tail")) {
        // Many tiny shapes (scales, spots): move each as a whole, no per-point work.
        const arcs: number[] = [];
        const rest: string[] = [];
        for (const sd of (el.getAttribute("d") || "").match(/M[^M]*/g) || []) {
          const m = /^M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)([\s\S]*)$/.exec(sd);
          if (m) { arcs.push(parseFloat(m[1]), parseFloat(m[2])); rest.push(m[3]); }
        }
        this.shapes.push({ el, flow, subs: [], ax: 0, ay: 0, arcs: Float32Array.from(arcs), rest });
      } else if (el.tagName === "path") {
        const d = el.getAttribute("d") || "";
        const subs: Sub[] = [];
        for (const sd of d.match(/M[^M]*/g) || []) {
          probe.setAttribute("d", sd);
          const len = probe.getTotalLength();
          if (!len) continue;
          const closed = /[zZ]\s*$/.test(sd);
          const step = parseFloat(el.getAttribute("data-step") || "3.5");
          const n = Math.max(2, Math.min(240, Math.round(len / step)));
          const count = closed ? n : n + 1;
          const pts = new Float32Array(count * 2);
          for (let i = 0; i < count; i++) {
            const p = probe.getPointAtLength((len * i) / n);
            pts[i * 2] = p.x;
            pts[i * 2 + 1] = p.y;
          }
          subs.push({ pts, closed });
        }
        this.shapes.push({ el, flow, subs, ax: 0, ay: 0 });
      } else {
        this.shapes.push({
          el, flow, subs: [],
          ax: parseFloat(el.getAttribute("data-ax") || "0"),
          ay: parseFloat(el.getAttribute("data-ay") || "0"),
        });
      }
    });
    probe.remove();
    this.ready = true;
  }

  /** Vertical wave displacement of the spine at x. */
  private wave(x: number, ph: number): number {
    const { head, tail, amp, lambda = 0.85 } = this.rig;
    const u = clamp((x - head) / (tail - head));
    return amp * (0.03 + 0.97 * u * u) * Math.sin(TAU * lambda * u - ph);
  }

  update(t: number) {
    if (!this.ready) this.sample();
    const rig = this.rig;
    const ph = TAU * ((rig.freq ?? 1.15) * this.speed * t + this.phase0);

    for (const s of this.shapes) {
      if (s.flow === "anchor") {
        s.el.setAttribute("transform", `translate(0 ${r1(this.wave(s.ax, ph))})`);
        continue;
      }
      if (s.arcs && s.rest) {
        let o = "";
        for (let i = 0; i < s.rest.length; i++) {
          const x = s.arcs[i * 2], y = s.arcs[i * 2 + 1];
          let dy = this.wave(x, ph);
          if (s.flow === "rigid-tail") dy += rig.whip * Math.pow(clamp((x - rig.attach) / (rig.tail - rig.attach)), 1.5) * Math.sin(ph - 1.1);
          o += "M" + r1(x) + "," + r1(y + dy) + s.rest[i];
        }
        s.el.setAttribute("d", o);
        continue;
      }
      let rot = 0, px = 0, py = 0, pdy = 0;
      if (s.flow === "pectoral" && rig.pectoral) {
        ({ x: px, y: py } = rig.pectoral);
        rot = ((rig.pectoral.deg * Math.PI) / 180) * Math.sin(ph * 2.1);
        pdy = this.wave(px, ph);
      }
      const cos = Math.cos(rot), sin = Math.sin(rot);
      let out = "";
      for (const sub of s.subs) {
        const p = sub.pts;
        for (let i = 0; i < p.length; i += 2) {
          let x = p[i], y = p[i + 1];
          if (rot) {
            const dx0 = x - px, dy0 = y - py;
            x = px + dx0 * cos - dy0 * sin;
            y = py + dx0 * sin + dy0 * cos + pdy;
          } else {
            y += this.wave(x, ph);
            if (s.flow === "tail") {
              const w = clamp((x - rig.attach) / (rig.tail - rig.attach));
              const extra = rig.whip * Math.pow(w, 1.5) * Math.sin(ph - 1.1);
              y += extra;
              x -= 0.2 * Math.abs(extra) * w;
            } else if (s.flow === "dorsal" && rig.dorsal) {
              const f = rig.dorsal;
              const k = clamp((f.base - p[i + 1]) / (f.base - f.tip));
              x += f.sway * k * k * Math.sin(ph - 0.8);
            } else if (s.flow === "anal" && rig.anal) {
              const f = rig.anal;
              const k = clamp((p[i + 1] - f.base) / (f.tip - f.base));
              x += f.sway * k * k * Math.sin(ph - 0.8);
            }
          }
          out += (i ? "L" : "M") + r1(x) + "," + r1(y);
        }
        if (sub.closed) out += "Z";
      }
      s.el.setAttribute("d", out);
    }
  }
}

/* ---- shared ticker ---------------------------------------------------------------------- */
const active = new Set<Swimmer>();
let raf = 0;
let lastNow = 0;
let slow = 0;
let interval = 30; // ms between swim updates (30 fps)

/**
 * Frame-time governor: on a struggling device, swim at half rate, then stop and leave the fish still.
 * Visitors get a calm page instead of a janky one. (Set window.__NO_SWIM_GOVERNOR__ to bypass in tests.)
 */
const govern = (dt: number) => {
  if ((window as unknown as { __NO_SWIM_GOVERNOR__?: boolean }).__NO_SWIM_GOVERNOR__) return;
  slow = dt > 75 ? slow + 1 : Math.max(0, slow - 2);
  if (slow > 12) interval = 66;
  if (slow > 60) active.clear();
};

const tick = (now: number) => {
  if (lastNow) govern(now - lastNow);
  lastNow = now;
  const t = now / 1000;
  active.forEach((s) => { if (now - s.last >= interval) { s.last = now; s.update(t); } });
  raf = active.size ? requestAnimationFrame(tick) : 0;
};
const wake = () => {
  if (!raf && active.size && !document.hidden) { lastNow = 0; raf = requestAnimationFrame(tick); }
};
if (typeof document !== "undefined") document.addEventListener("visibilitychange", wake);

/** Starts swimming while the SVG is on screen. Returns a cleanup function. */
export function attachSwimmer(svg: SVGSVGElement, rig: Rig, speed = 1): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  // Low-memory devices: leave the fish still.
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
  if (mem !== undefined && mem < 3) return () => {};
  const swimmer = new Swimmer(svg, rig, speed);
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { active.add(swimmer); wake(); } else active.delete(swimmer);
  }, { rootMargin: "80px" });
  io.observe(svg);
  return () => { io.disconnect(); active.delete(swimmer); };
}
