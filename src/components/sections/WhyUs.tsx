"use client";

import { useRef } from "react";
import { Underwater } from "@/components/fx/Underwater";
import { features, type Feature } from "@/data/features";
import { useGsapScope } from "@/hooks/useGsapScope";

function FeatureBlock({ f }: { f: Feature }) {
  const box = useRef<HTMLDivElement>(null);
  const Icon = f.icon;
  // A soft light follows the pointer, like sun through the surface.
  const onMove = (e: React.PointerEvent) => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={box}
      data-g
      data-feature
      onPointerMove={onMove}
      className="group relative overflow-hidden px-1 py-10 sm:px-8 sm:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgb(0 184 169 / 0.16), transparent 70%)" }}
      />
      <span aria-hidden="true" data-line className="absolute left-0 right-0 top-0 h-px origin-left bg-aqua/20" />
      <div className="relative flex items-start gap-6">
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-aqua/25 text-aqua transition-all duration-500 group-hover:border-aqua group-hover:bg-aqua group-hover:text-abyss">
          <Icon className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-[1.65rem] leading-tight sm:text-[1.9rem]">{f.title}</h3>
          <p className="mt-3 max-w-[34ch] text-[1rem] leading-relaxed text-foam/65">{f.body}</p>
          <span aria-hidden="true" className="mt-6 block h-px w-10 bg-gold transition-all duration-700 ease-water group-hover:w-28" />
        </div>
      </div>
    </div>
  );
}

export function WhyUs() {
  const ref = useGsapScope<HTMLElement>(({ gsap, el }) => {
    gsap.fromTo("[data-why-head]", { yPercent: 105, autoAlpha: 0 }, {
      yPercent: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out",
      scrollTrigger: { trigger: "[data-why-title]", start: "top 82%", once: true },
    });
    gsap.fromTo("[data-why-note]", { y: 20, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1, delay: 0.2,
      scrollTrigger: { trigger: "[data-why-title]", start: "top 82%", once: true },
    });
    gsap.fromTo(gsap.utils.toArray<HTMLElement>("[data-feature]", el), { y: 44, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.12,
      scrollTrigger: { trigger: "[data-feature-grid]", start: "top 80%", once: true },
    });
    // Icons draw themselves as each block arrives.
    gsap.utils.toArray<HTMLElement>("[data-feature]", el).forEach((f, i) => {
      gsap.fromTo(f.querySelectorAll("svg path, svg circle, svg line, svg polyline, svg rect"), { drawSVG: "0%" }, {
        drawSVG: "100%", duration: 1.6, ease: "power2.inOut", stagger: 0.07, delay: 0.3 + i * 0.12,
        scrollTrigger: { trigger: "[data-feature-grid]", start: "top 80%", once: true },
      });
    });
    gsap.fromTo(gsap.utils.toArray<HTMLElement>("[data-line]", el), { scaleX: 0 }, {
      scaleX: 1, duration: 1.6, ease: "expo.out", stagger: 0.12,
      scrollTrigger: { trigger: "[data-feature-grid]", start: "top 80%", once: true },
    });
  });

  return (
    <section id="why" ref={ref} aria-labelledby="why-title" className="relative overflow-hidden bg-deep py-28 sm:py-36 lg:py-44">
      <Underwater rays={false} className="opacity-50" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-abyss to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-abyss to-transparent" />

      <div className="relative mx-auto grid max-w-[96rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="lg:col-span-5 lg:pr-12">
          <div className="lg:sticky lg:top-32">
            <h2 id="why-title" data-why-title className="display-lg max-w-[9ch]">
              <span className="block overflow-hidden pb-[0.12em]"><span data-g data-why-head className="block">Care in Every Detail.</span></span>
            </h2>
            <p data-g data-why-note className="mt-8 max-w-[26rem] text-foam/65">
              Good fish keeping is made of small things done well. These are the ones we keep coming back to.
            </p>
          </div>
        </div>
        <div data-feature-grid className="grid sm:grid-cols-2 lg:col-span-7">
          {features.map((f) => <FeatureBlock key={f.title} f={f} />)}
        </div>
      </div>
    </section>
  );
}
