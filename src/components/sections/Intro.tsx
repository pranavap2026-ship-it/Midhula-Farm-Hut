"use client";

import { Scene } from "@/components/art/Scenes";
import { MediaImage } from "@/components/ui/MediaImage";
import { useGsapScope } from "@/hooks/useGsapScope";

export function Intro() {
  const ref = useGsapScope<HTMLElement>(({ gsap, el }) => {
    // Image curtain: the frame opens from the bottom while the photo settles in.
    gsap.fromTo("[data-intro-frame]", { clipPath: "inset(100% 0% 0% 0%)" }, {
      clipPath: "inset(0% 0% 0% 0%)", ease: "power3.inOut", duration: 1.5,
      scrollTrigger: { trigger: "[data-intro-frame]", start: "top 82%", once: true },
    });
    gsap.fromTo("[data-intro-img]", { scale: 1.28 }, {
      scale: 1, ease: "none",
      scrollTrigger: { trigger: "[data-intro-frame]", start: "top 90%", end: "bottom 30%", scrub: true },
    });
    gsap.to("[data-intro-ripples]", {
      yPercent: -18, ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
    });
    gsap.utils.toArray<HTMLElement>("[data-intro-line]", el).forEach((n, i) => {
      gsap.fromTo(n, { yPercent: 105, autoAlpha: 0 }, {
        yPercent: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out", delay: i * 0.08,
        scrollTrigger: { trigger: "[data-intro-copy]", start: "top 78%", once: true },
      });
    });
    gsap.fromTo("[data-intro-fade]", { y: 22, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.12,
      scrollTrigger: { trigger: "[data-intro-copy]", start: "top 68%", once: true },
    });
  });

  return (
    <section id="farm" ref={ref} aria-labelledby="intro-title" className="relative overflow-hidden bg-abyss py-28 sm:py-36 lg:py-44">
      {/* Ripple rings: a quiet visual detail rather than a number */}
      <div data-intro-ripples aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[46rem] w-[46rem] opacity-60">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="absolute inset-0 rounded-full border border-aqua/15" style={{ transform: `scale(${0.35 + i * 0.22})` }} />
        ))}
        <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
      </div>

      <div className="relative mx-auto grid max-w-[96rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-6 lg:pr-10">
          <div data-intro-frame data-g-clip className="relative mx-auto aspect-[4/5] w-full max-w-[40rem] overflow-hidden bg-deep lg:mx-0">
            <div data-intro-img className="absolute inset-0 will-change-transform">
              <MediaImage
                slot="farm/intro"
                alt="Fish tanks on the Midhula Farm Hut farm"
                sizes="(min-width: 1024px) 45vw, 92vw"
                fallback={<Scene kind="tanks" className="h-full w-full" />}
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-abyss/55 via-transparent to-teal/10" />
            <p className="absolute bottom-5 left-5 right-5 text-sm text-foam/80">Where every tank begins.</p>
          </div>
        </div>

        <div data-intro-copy className="lg:col-span-6 lg:pl-10">
          <p data-g data-intro-fade className="text-[0.74rem] tracking-[0.32em] text-gold">WELCOME TO OUR WORLD</p>
          <h2 id="intro-title" className="display-lg mt-6 max-w-[15ch]">
            {["More Than Just Fish.", "A Passion for Aquatic Life."].map((l, i) => (
              <span key={l} className={`block overflow-hidden pb-[0.12em] ${i === 1 ? "mt-[0.2em] italic text-aqua/90 [font-variation-settings:'SOFT'_100,'WONK'_1]" : ""}`}>
                <span data-g data-intro-line className="block">{l}</span>
              </span>
            ))}
          </h2>
          <div className="mt-10 max-w-[34rem] space-y-5 text-[1.05rem] leading-[1.8] text-foam/70">
            <p data-g data-intro-fade>
              Midhula Farm Hut is built around a simple idea: fish that are a joy to watch deserve to be looked after properly. Our collection is a colourful one, with guppies, goldfish, cichlids, livebearers and other ornamental fish chosen for their beauty and character.
            </p>
            <p data-g data-intro-fade>
              Alongside the fish, we offer the aquatic products that help a home aquarium thrive. Whether you are setting up your first tank or adding a centrepiece to a mature one, you can talk to us directly and we will help you find the right fit.
            </p>
          </div>
          <a data-g data-intro-fade href="#collection" className="mt-10 inline-flex items-center gap-3 border-b border-gold/60 pb-1.5 text-foam transition-colors hover:border-aqua hover:text-aqua">
            See what we keep
          </a>
        </div>
      </div>
    </section>
  );
}
