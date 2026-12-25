"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Expand } from "lucide-react";
import { Scene } from "@/components/art/Scenes";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { MediaImage } from "@/components/ui/MediaImage";
import { siteConfig } from "@/config/site";
import { gallery } from "@/data/gallery";
import { useGsapScope } from "@/hooks/useGsapScope";
import { Lightbox } from "./Lightbox";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  const ref = useGsapScope<HTMLElement>(({ gsap, ScrollTrigger, el }) => {
    gsap.fromTo("[data-gal-head]", { yPercent: 105, autoAlpha: 0 }, {
      yPercent: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out",
      scrollTrigger: { trigger: "[data-gal-title]", start: "top 82%", once: true },
    });
    gsap.fromTo("[data-gal-note]", { y: 20, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1, delay: 0.2,
      scrollTrigger: { trigger: "[data-gal-title]", start: "top 82%", once: true },
    });
    // Images wipe in from the left and settle from a slight zoom.
    ScrollTrigger.batch(gsap.utils.toArray<HTMLElement>("[data-gtile]", el), {
      start: "top 92%",
      once: true,
      onEnter: (batch) => {
        gsap.fromTo(batch, { clipPath: "inset(0 100% 0 0)", autoAlpha: 1 }, {
          clipPath: "inset(0 0% 0 0)", duration: 1.3, ease: "power3.inOut", stagger: 0.1,
          onComplete: () => { gsap.set(batch, { clearProps: "clipPath" }); },
        });
        gsap.fromTo(batch.map((b) => b.querySelector("[data-gimg]")), { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "power3.out", stagger: 0.1 });
      },
    });
  });

  return (
    <section id="gallery" ref={ref} aria-labelledby="gallery-title" className="relative bg-abyss py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[96rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 id="gallery-title" data-gal-title className="display-lg max-w-[11ch]">
            <span className="block overflow-hidden pb-[0.12em]"><span data-g data-gal-head className="block">A Glimpse Into Our World.</span></span>
          </h2>
          <p data-g data-gal-note className="max-w-[24rem] text-foam/60 md:pb-3">
            Colour, tanks, packing days and quiet close-ups. Tap any picture to see it larger.
          </p>
        </div>

        <ul className="mt-14 grid grid-flow-dense grid-cols-2 gap-3 auto-rows-[9.5rem] sm:gap-4 md:grid-cols-12 md:auto-rows-[7.25rem] lg:auto-rows-[8.5rem]">
          {gallery.map((g, i) => (
            <li key={g.id} className={g.span}>
              <button
                type="button"
                data-g
                data-gtile
                onClick={() => setOpen(i)}
                aria-label={`Open image: ${g.caption}`}
                className="group relative block h-full w-full overflow-hidden bg-deep text-left"
              >
                <div data-gimg className="absolute inset-0">
                  <div className="absolute inset-0 transition-transform duration-[1400ms] ease-water group-hover:scale-[1.08]">
                    <MediaImage
                      slot={`gallery/${g.id}`}
                      alt={g.alt}
                      sizes="(min-width: 768px) 40vw, 50vw"
                      fallback={<Scene kind={g.scene} live={i === 0} className="h-full w-full" />}
                    />
                  </div>
                </div>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-abyss/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100" />
                <span className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2 text-sm text-foam transition-all duration-500 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  {g.caption}
                  <Expand className="h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-aqua/15 pt-10 sm:flex-row sm:items-center">
          <p className="max-w-[30rem] font-display text-2xl leading-snug text-foam sm:text-3xl">
            More from the farm, every day on Instagram.
          </p>
          <MagneticButton href={siteConfig.instagram} external variant="ghost">
            <InstagramIcon className="h-[1.1rem] w-[1.1rem] text-aqua" />
            Follow Our Journey on Instagram
          </MagneticButton>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox items={gallery} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
      </AnimatePresence>
    </section>
  );
}
