"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Fish } from "@/components/art/Fish";
import { Scene } from "@/components/art/Scenes";
import { MediaImage } from "@/components/ui/MediaImage";
import { categories, type Category } from "@/data/collections";
import { useGsapScope } from "@/hooks/useGsapScope";
import { enquiryAbout, whatsappUrl } from "@/lib/whatsapp";

/** Asymmetric 12-column layout: one large feature, then tiles of different sizes. */
const placement = [
  "md:col-span-7 md:row-span-2 min-h-[26rem] md:min-h-0",
  "md:col-span-5 min-h-[18rem]",
  "md:col-span-5 min-h-[18rem]",
  "md:col-span-4 min-h-[19rem]",
  "md:col-span-4 min-h-[19rem] md:top-10",
  "md:col-span-4 min-h-[19rem]",
];

function Tile({ c, i }: { c: Category; i: number }) {
  const featured = i === 0;
  const href = whatsappUrl(enquiryAbout(c.enquiry));
  const img = useRef<HTMLDivElement>(null);
  // The picture drifts against the pointer for a sense of depth (mouse only).
  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !img.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    img.current.style.transform = `translate(${(-x * 20).toFixed(1)}px, ${(-y * 14).toFixed(1)}px)`;
  };
  const onLeave = () => { if (img.current) img.current.style.transform = ""; };
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Explore ${c.name} (opens a WhatsApp enquiry)`}
      data-g
      data-tile
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative isolate block overflow-hidden bg-deep ${placement[i]}`}
    >
      <div ref={img} className="absolute inset-0 transition-transform duration-[1400ms] ease-water group-hover:scale-[1.1]">
        <MediaImage
          slot={`collection/${c.id}`}
          alt={`${c.name} at Midhula Farm Hut`}
          sizes={featured ? "(min-width: 768px) 58vw, 92vw" : "(min-width: 768px) 36vw, 92vw"}
          fallback={<Scene kind={c.scene} live={featured} className="h-full w-full" />}
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-abyss/20 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-teal/0 via-transparent to-teal/0 transition-all duration-700 group-hover:from-teal/15 group-hover:to-kelp/30" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
        <div>
          <h3 className={`overflow-hidden font-display leading-none ${featured ? "text-[clamp(2.4rem,5vw,4.6rem)]" : "text-[clamp(1.8rem,2.8vw,2.6rem)]"}`}>
            {/* Animated name: letters rise one by one on hover */}
            <span className="sr-only">{c.name}</span>
            <span aria-hidden="true" className="flex flex-wrap">
              {c.name.split("").map((ch, k) => (
                <span key={k} className="relative inline-block overflow-hidden pb-[0.1em]">
                  <span className="block transition-transform duration-500 ease-water group-hover:-translate-y-full" style={{ transitionDelay: `${k * 18}ms` }}>
                    {ch === " " ? "\u00a0" : ch}
                  </span>
                  <span className="absolute inset-0 block translate-y-full text-aqua transition-transform duration-500 ease-water group-hover:translate-y-0" style={{ transitionDelay: `${k * 18}ms` }}>
                    {ch === " " ? "\u00a0" : ch}
                  </span>
                </span>
              ))}
            </span>
          </h3>
          <p className={`mt-3 max-w-[26ch] text-foam/70 ${featured ? "text-base" : "text-sm"}`}>{c.blurb}</p>
        </div>
        <span className="flex shrink-0 items-center gap-2 text-sm text-foam">
          <span className="hidden sm:inline">Explore</span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-foam/30 transition-all duration-500 group-hover:rotate-45 group-hover:border-aqua group-hover:bg-aqua group-hover:text-abyss">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </span>
      </div>
      {/* A swimmer that slips into view on hover (decorative) */}
      <div aria-hidden="true" className="pointer-events-none absolute right-[-12%] top-6 hidden w-[44%] translate-x-10 opacity-0 transition-all duration-1000 ease-water group-hover:translate-x-0 group-hover:opacity-90 md:block">
        {i !== 0 && <Fish kind={c.fish} />}
      </div>
    </a>
  );
}

export function Collection() {
  const ref = useGsapScope<HTMLElement>(({ gsap, el }) => {
    gsap.fromTo("[data-col-head]", { yPercent: 105, autoAlpha: 0 }, {
      yPercent: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out",
      scrollTrigger: { trigger: "[data-col-title]", start: "top 82%", once: true },
    });
    gsap.fromTo("[data-col-note]", { y: 20, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1, delay: 0.2,
      scrollTrigger: { trigger: "[data-col-title]", start: "top 82%", once: true },
    });
    gsap.fromTo(gsap.utils.toArray<HTMLElement>("[data-tile]", el), { y: 70, autoAlpha: 0, clipPath: "inset(0 0 14% 0)" }, {
      y: 0, autoAlpha: 1, clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "power3.out", stagger: 0.14,
      scrollTrigger: { trigger: "[data-tile-grid]", start: "top 78%", once: true },
      onComplete: () => { gsap.set("[data-tile]", { clearProps: "clipPath" }); },
    });
  });

  return (
    <section id="collection" ref={ref} aria-labelledby="collection-title" className="water-wash relative py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[96rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 id="collection-title" data-col-title className="display-lg max-w-[12ch]">
            <span className="block overflow-hidden pb-[0.12em]"><span data-g data-col-head className="block">Find Your Next Favourite.</span></span>
          </h2>
          <p data-g data-col-note className="max-w-[24rem] text-foam/60 md:pb-3">
            Pick a family to start a conversation. Each tile opens a WhatsApp enquiry about that group of fish.
          </p>
        </div>

        <div data-tile-grid className="mt-14 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12 md:auto-rows-[15rem] lg:auto-rows-[17rem] md:pb-10">
          {categories.map((c, i) => <Tile key={c.id} c={c} i={i} />)}
        </div>
      </div>
    </section>
  );
}
