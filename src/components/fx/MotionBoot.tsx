"use client";

import { useEffect } from "react";
import { getGsap } from "@/lib/gsap";

/**
 * Rendered last on the page. By the time its effect runs, every section has applied its GSAP
 * starting state inline, so the CSS "hidden until animated" guard (.js-anim) can be released.
 */
export function MotionBoot() {
  useEffect(() => {
    const { ScrollTrigger } = getGsap();
    document.documentElement.classList.remove("js-anim");
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    // Fonts / images can shift layout after hydration.
    const t = window.setTimeout(refresh, 600);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
    };
  }, []);
  return null;
}
