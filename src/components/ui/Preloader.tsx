"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

/**
 * Brand loading screen. Holds for a beat (and until fonts are ready), then closes like an iris.
 * Dispatches "app:ready" so the hero entrance starts as the screen opens.
 * Skipped entirely for reduced motion; a CSS failsafe hides it if scripts never run.
 */
export function Preloader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      html.classList.add("is-ready");
      window.dispatchEvent(new Event("app:ready"));
      setGone(true);
      return;
    }
    let cancelled = false;
    const minimum = new Promise((r) => setTimeout(r, 1250));
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.all([minimum, fonts]).then(() => {
      if (cancelled) return;
      html.classList.add("is-ready");
      window.dispatchEvent(new Event("app:ready"));
      setTimeout(() => !cancelled && setGone(true), 1600);
    });
    return () => { cancelled = true; };
  }, []);

  if (gone) return null;
  return (
    <div className="preloader" aria-hidden="true">
      <div className="flex flex-col items-center gap-7">
        <span className="relative flex h-32 w-32 items-center justify-center">
          {[0, 1, 2].map((i) => (
            <span key={i} className="ripple-ring absolute inset-0 rounded-full border border-aqua/40" style={{ animationDelay: `${-i * 1.2}s` }} />
          ))}
          <LogoMark className="h-24 w-24" />
        </span>
        <span className="font-display text-xl tracking-wide text-foam/80">Midhula Farm Hut</span>
        <span className="relative block h-px w-44 overflow-hidden bg-foam/15">
          <span className="preloader-bar absolute inset-y-0 left-0 block w-full origin-left bg-gradient-to-r from-teal to-aqua" />
        </span>
      </div>
    </div>
  );
}
