"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; r: number; vy: number; ph: number; a: number; bubble: boolean };

/**
 * Light-weight canvas particles: drifting marine snow plus a few rising bubbles.
 * Pauses when off-screen or when the tab is hidden; renders a single still frame for reduced motion.
 */
export function Particles({ count = 56, className = "" }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, raf = 0, inView = true;
    const parts: P[] = [];

    const make = (initial: boolean): P => {
      const bubble = Math.random() < 0.26;
      return {
        bubble,
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 20,
        r: bubble ? 2.5 + Math.random() * 6 : 0.6 + Math.random() * 1.6,
        vy: bubble ? 0.25 + Math.random() * 0.55 : 0.04 + Math.random() * 0.16,
        ph: Math.random() * Math.PI * 2,
        a: bubble ? 0.25 + Math.random() * 0.35 : 0.2 + Math.random() * 0.5,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts.length = 0;
      const n = w < 640 ? Math.round(count * 0.55) : count;
      for (let i = 0; i < n; i++) parts.push(make(true));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        if (!reduce) {
          p.y -= p.vy;
          p.x += Math.sin(t * 0.0006 + p.ph) * (p.bubble ? 0.35 : 0.12);
          if (p.y < -20) Object.assign(p, make(false), { x: Math.random() * w });
        }
        if (p.bubble) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(200,255,245,${p.a})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, Math.max(p.r * 0.2, 0.6), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${p.a + 0.2})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(190,255,240,${p.a})`;
          ctx.fill();
        }
      }
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!reduce && !raf && inView && !document.hidden) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    resize();
    draw(0);
    start();

    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView ? start() : stop(); });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { resize(); draw(0); });
    ro.observe(canvas);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", vis);

    return () => { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, [count]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
