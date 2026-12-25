"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

type Ctx = {
  gsap: ReturnType<typeof getGsap>["gsap"];
  ScrollTrigger: ReturnType<typeof getGsap>["ScrollTrigger"];
  el: HTMLElement;
};

/**
 * Runs GSAP / ScrollTrigger setup scoped to one section.
 * - Everything is created inside gsap.matchMedia, so it is reverted on unmount.
 * - Nothing runs for visitors who prefer reduced motion: content stays in its final state.
 */
export function useGsapScope<T extends HTMLElement = HTMLElement>(setup: (ctx: Ctx) => void | (() => void)) {
  const ref = useRef<T | null>(null);
  const setupRef = useRef(setup);
  setupRef.current = setup;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => setupRef.current({ gsap, ScrollTrigger, el }), el);
    return () => mm.revert();
  }, []);

  return ref;
}
