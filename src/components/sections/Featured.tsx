"use client";

import { MessageCircle } from "lucide-react";
import { Fish } from "@/components/art/Fish";
import { MediaImage } from "@/components/ui/MediaImage";
import { AVAILABILITY_PLACEHOLDER, PRICE_PLACEHOLDER, products, type Product } from "@/data/products";
import { useGsapScope } from "@/hooks/useGsapScope";
import { enquiryAbout, whatsappUrl } from "@/lib/whatsapp";

/** Each arch window gets its own water tint so the row feels varied, not stamped. */
const tints = [
  "linear-gradient(180deg,#0f6f78 0%,#0a3d4a 55%,#071b22 100%)",
  "linear-gradient(180deg,#8a5a1a 0%,#2f3d33 55%,#0a1a1b 100%)",
  "linear-gradient(180deg,#0f4f9a 0%,#0a2d5a 55%,#061423 100%)",
  "linear-gradient(180deg,#8a2a52 0%,#3a2440 55%,#0b141c 100%)",
];
const offsets = ["", "lg:mt-20", "lg:mt-6", "lg:mt-28"];

function ProductCard({ p, i }: { p: Product; i: number }) {
  const price = p.price ?? PRICE_PLACEHOLDER;
  const availability = p.availability || AVAILABILITY_PLACEHOLDER;
  return (
    <article data-g data-product className={`group relative flex flex-col hover:z-20 ${offsets[i % offsets.length]}`}>
      <div className="relative aspect-[3/4] w-full">
        {/* Arch window */}
        <div className="absolute inset-0 overflow-hidden rounded-t-[999px] border border-aqua/15" style={{ background: tints[i % tints.length] }}>
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-aqua/25 to-transparent transition-opacity duration-700 group-hover:opacity-80" />
          <span
            aria-hidden="true"
            className="fx-ray absolute left-[16%] top-0 block h-full w-[36%] bg-gradient-to-b from-foam/25 to-transparent blur-xl"
            style={{ ["--r" as string]: "9deg", ["--o" as string]: 0.6, ["--dx" as string]: "16px", animationDelay: `${-i * 2.3}s` }}
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-abyss/80 to-transparent" />
          <div aria-hidden="true" className="absolute inset-x-[22%] bottom-[16%] h-7 rounded-[50%] bg-black/45 blur-xl transition-opacity duration-700 group-hover:opacity-60" />
        </div>
        {/* The fish breaks the frame. Positioned with margins so GSAP can own the transform. */}
        <div data-fish className="absolute left-0 top-[36%] aspect-[8/5] w-full sm:left-1/2 sm:-ml-[54%] sm:w-[108%]">
          <div className="relative h-full w-full transition-transform duration-[900ms] ease-water group-hover:-translate-y-3 group-hover:-rotate-2">
            <div className="fish-float h-full w-full" style={{ ["--fd" as string]: `${-i * 1.9}s` }}>
              <MediaImage
                slot={`products/${p.id}`}
                alt={p.name}
                sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 92vw"
                fit="contain"
                fallback={<Fish kind={p.fish} variant={p.variant} label={p.name} motion="swim" speed={0.85 + i * 0.1} className="h-full w-full" />}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-1 flex-col">
        <h3 className="text-[1.75rem] leading-tight">{p.name}</h3>
        <p className="mt-3 max-w-[30ch] text-[0.98rem] leading-relaxed text-foam/65">{p.description}</p>

        <div className="mt-6 flex items-center justify-between gap-3 border-y border-aqua/15 py-3 text-sm">
          <span className="text-gold">{price}</span>
          <span className="inline-flex items-center gap-2 text-foam/70">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal" />
            {availability}
          </span>
        </div>

        <a
          href={whatsappUrl(enquiryAbout(p.enquiry))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${p.name} on WhatsApp`}
          className="mt-5 inline-flex items-center justify-center gap-2.5 rounded-full border border-teal/50 px-5 py-3.5 text-[0.93rem] text-foam transition-colors duration-300 hover:bg-teal hover:text-abyss"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}

export function Featured() {
  const ref = useGsapScope<HTMLElement>(({ gsap, el }) => {
    gsap.fromTo("[data-feat-head]", { yPercent: 105, autoAlpha: 0 }, {
      yPercent: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out",
      scrollTrigger: { trigger: "[data-feat-title]", start: "top 82%", once: true },
    });
    gsap.fromTo("[data-feat-note]", { y: 20, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1, delay: 0.2,
      scrollTrigger: { trigger: "[data-feat-title]", start: "top 82%", once: true },
    });
    gsap.utils.toArray<HTMLElement>("[data-product]", el).forEach((card, i) => {
      const fish = card.querySelector("[data-fish]");
      gsap.fromTo(card, { y: 80, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 1.2, ease: "power3.out", delay: (i % 2) * 0.08,
        scrollTrigger: { trigger: card, start: "top 86%", once: true },
      });
      if (fish) {
        gsap.fromTo(fish, { xPercent: -12 }, {
          xPercent: 0, ease: "none",
          scrollTrigger: { trigger: card, start: "top 95%", end: "center 55%", scrub: 0.8 },
        });
      }
    });
  });

  return (
    <section id="featured" ref={ref} aria-labelledby="featured-title" className="relative overflow-hidden bg-abyss py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[96rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 id="featured-title" data-feat-title className="display-lg max-w-[13ch]">
            <span className="block overflow-hidden pb-[0.12em]"><span data-g data-feat-head className="block">Meet the Stars of Our Aquatic World.</span></span>
          </h2>
          <p data-g data-feat-note className="max-w-[24rem] text-foam/60 md:pb-3">
            A sample of the fish we love to share. Pricing and availability change often, so we confirm both with you directly.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
          {products.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
