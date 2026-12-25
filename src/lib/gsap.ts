"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

let registered = false;

/** Registers GSAP plugins once (client only) and returns the instances. */
export function getGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}
