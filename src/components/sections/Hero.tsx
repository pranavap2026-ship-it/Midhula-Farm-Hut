"use client";

import { ArrowDown, MessageCircle } from "lucide-react";
import { Guppy, Tetra } from "@/components/art/Fish";
import { Kelp } from "@/components/art/Plants";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { Particles } from "@/components/fx/Particles";
import { Underwater } from "@/components/fx/Underwater";
import { WaveDivider } from "@/components/fx/WaveDivider";
import { MediaImage } from "@/components/ui/MediaImage";
import { useGsapScope } from "@/hooks/useGsapScope";
import { whatsappUrl } from "@/lib/whatsapp";

const BUBBLES = [
  { s: 7, x: 0, bx: -18, by: -150, bd: 4.6, bl: 0 },
  { s: 11, x: 6, bx: -34, by: -210, bd: 5.6, bl: -1.4 },
  { s: 5, x: -4, bx: -10, by: -130, bd: 4.0, bl: -2.6 },
  { s: 9, x: 10, bx: -46, by: -240, bd: 6.2, bl: -3.1 },
  { s: 6, x: 2, bx: -24, by: -170, bd: 4.9, bl: -0.7 },
  { s: 13, x: 14, bx: -60, by: -260, bd: 6.8, bl: -4.2 },
];

/** A far-off school drifting across the water column. */
const SCHOOL = [
  { top: "17%", w: 34, dd: 74, dl: -8, o: 0.2 },
  { top: "21%", w: 26, dd: 74, dl: -11, o: 0.16 },
  { top: "19%", w: 30, dd: 74, dl: -14, o: 0.18 },
  { top: "44%", w: 40, dd: 96, dl: -52, o: 0.16 },
  { top: "47%", w: 30, dd: 96, dl: -55, o: 0.13 },
  { top: "70%", w: 46, dd: 64, dl: -30, o: 0.14 },
];

const LINES = [
  { words: ["Discover", "Life"], italic: false },
  { words: ["Beneath", "the", "Surface."], italic: true },
];

export function Hero() {
  const ref = useGsapScope<HTMLElement>(({ gsap, ScrollTrigger, el }) => {
    const q = <T extends Element>(s: string) => gsap.utils.toArray<T>(s, el);

    // ---- Entrance -------------------------------------------------------------------------
    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, paused: true });
    tl.fromTo("[data-hero-glow]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, 0)
      .fromTo("[data-hero-word]", { yPercent: 118, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.25, stagger: 0.1 }, 0.25)
      .fromTo("[data-hero-fish-enter]", { x: "26vw", y: 60, rotate: 7, scale: 0.9, autoAlpha: 0 }, { x: 0, y: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 2.6, ease: "power3.out" }, 0.35)
      .fromTo("[data-hero-sub]", { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1 }, 0.95)
      .fromTo("[data-hero-cta]", { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.12 }, 1.1)
      .fromTo("[data-hero-meta]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 1.7)
      .fromTo("[data-hero-kelp]", { yPercent: 18, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 2, stagger: 0.15 }, 0.4);

    // The entrance waits for the loading screen to open (failsafe: start anyway).
    const go = () => tl.play();
    let failsafe = 0;
    if (document.documentElement.classList.contains("is-ready")) go();
    else {
      window.addEventListener("app:ready", go, { once: true });
      failsafe = window.setTimeout(go, 4200);
    }

    // ---- Idle life: the fish hovers, distant fish drift -------------------------------------
    gsap.to("[data-hero-fish-idle]", { y: -16, rotate: -1.4, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
    q<HTMLElement>("[data-hero-distant]").forEach((n, i) => {
      gsap.to(n, { x: i % 2 ? -140 : 160, y: i % 2 ? 18 : -22, duration: 26 + i * 7, ease: "sine.inOut", yoyo: true, repeat: -1 });
    });

    // ---- Scroll parallax (depth between layers) --------------------------------------------
    const scroll = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 } });
    scroll
      .to("[data-hero-fish-scroll]", { yPercent: -16, xPercent: -5, scale: 1.07, ease: "none" }, 0)
      .to("[data-hero-copy]", { yPercent: -12, autoAlpha: 0.1, ease: "none" }, 0)
      .to("[data-hero-water]", { yPercent: 10, ease: "none" }, 0)
      .to("[data-hero-distant-wrap]", { yPercent: -22, ease: "none" }, 0)
      .to("[data-hero-kelp-wrap]", { yPercent: -10, ease: "none" }, 0);

    // ---- Pointer parallax (fine pointers only) ----------------------------------------------
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const fx = gsap.quickTo("[data-hero-fish-mouse]", "x", { duration: 1.4, ease: "power3.out" });
      const fy = gsap.quickTo("[data-hero-fish-mouse]", "y", { duration: 1.4, ease: "power3.out" });
      const wx = gsap.quickTo("[data-hero-water]", "x", { duration: 2, ease: "power3.out" });
      const kx = gsap.quickTo("[data-hero-kelp-wrap]", "x", { duration: 1.8, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        fx(nx * -34); fy(ny * -22); wx(nx * 14); kx(nx * 22);
      };
      el.addEventListener("pointermove", onMove);
      return () => {
        el.removeEventListener("pointermove", onMove);
        window.removeEventListener("app:ready", go);
        window.clearTimeout(failsafe);
      };
    }
    return () => {
      window.removeEventListener("app:ready", go);
      window.clearTimeout(failsafe);
    };
  });

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-abyss"
    >
      {/* Water column */}
      <div
        data-g
        data-hero-glow
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(130%_90%_at_78%_-12%,#10706d_0%,#0a3f44_30%,#08181d_62%,#080e12_100%)]"
      />
      <div data-hero-water className="absolute -inset-x-[3%] inset-y-0">
        <Underwater />
      </div>

      {/* Distant fish: out of focus, very low contrast */}
      <div data-hero-distant-wrap aria-hidden="true" className="pointer-events-none absolute inset-0">
        {SCHOOL.map((f, i) => (
          <div key={i} className="fx-drift absolute left-0 blur-[1.5px]" style={{ top: f.top, width: f.w, opacity: f.o, ["--dd" as string]: `${f.dd}s`, ["--dl" as string]: `${f.dl}s` }}>
            <div className="-scale-x-100"><Tetra motion="css" /></div>
          </div>
        ))}
        <div data-hero-distant className="absolute left-[8%] top-[24%] w-20 opacity-[0.22] blur-[2px] sm:w-28"><Tetra /></div>
        <div data-hero-distant className="absolute left-[46%] top-[14%] w-14 opacity-[0.16] blur-[3px] sm:w-20"><div className="-scale-x-100"><Tetra /></div></div>
        <div data-hero-distant className="absolute right-[12%] top-[62%] hidden w-24 opacity-[0.2] blur-[2.5px] md:block"><Tetra /></div>
      </div>

      <Particles count={58} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_38%,rgb(8_14_18/0.7)_100%)]" />

      {/* Copy */}
      <div className="relative z-20 flex flex-1 items-center">
        <div data-hero-copy className="mx-auto w-full max-w-[96rem] px-5 pb-8 pt-28 sm:px-8 md:pl-24 lg:px-12 lg:pb-28 lg:pl-28">
          <h1 className="display-xl max-w-[16ch] text-[clamp(3.1rem,7.6vw,8.4rem)] leading-[0.94]">
            {LINES.map((line, li) => (
              <span key={li} className={`block ${line.italic ? "italic [font-variation-settings:'SOFT'_100,'WONK'_1]" : ""}`}>
                {line.words.map((w, wi) => (
                  <span key={w + wi}>
                    <span className="inline-block overflow-hidden pb-[0.14em] pr-[0.06em] align-bottom">
                      <span
                        data-g
                        data-hero-word
                        className={`inline-block will-change-transform ${line.italic ? "light-sweep" : ""}`}
                        style={{ ["--i" as string]: wi }}
                      >{w}</span>
                    </span>
                    {wi < line.words.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p data-g data-hero-sub className="mt-7 max-w-[34rem] text-[1.05rem] leading-relaxed text-foam/75 sm:text-lg">
            Explore a vibrant world of ornamental fish, aquatic beauty, and everything that brings your aquarium to life.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-4">
            <span data-g data-hero-cta>
              <MagneticButton href="#collection" variant="primary">
                Explore Our Collection
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-abyss/90 text-aqua"><ArrowDown className="h-3.5 w-3.5" /></span>
              </MagneticButton>
            </span>
            <span data-g data-hero-cta>
              <MagneticButton href={whatsappUrl()} variant="ghost" external>
                <MessageCircle className="h-[1.1rem] w-[1.1rem] text-aqua" aria-hidden="true" />
                Chat With Us
              </MagneticButton>
            </span>
          </div>
        </div>
      </div>

      {/* The star: a large ornamental fish, layered for scroll / pointer / entrance / idle motion */}
      <div
        data-hero-fish-scroll
        className="pointer-events-none relative z-[5] mr-0 ml-auto w-[98vw] max-w-none sm:-mr-[2vw] sm:w-[86vw] lg:absolute lg:bottom-[5vh] lg:right-[1.5vw] lg:mr-0 lg:w-[min(58vw,980px)]"
      >
        <div data-g data-hero-fish-enter>
          <div data-hero-fish-mouse>
            <div data-hero-fish-idle className="relative aspect-[8/5]">
              {/* Static glow behind the fish (cheaper than a CSS drop-shadow on an animating SVG) */}
              <div aria-hidden="true" className="absolute inset-x-[6%] top-[18%] h-[62%] rounded-[50%] bg-teal/20 blur-[70px]" />
              {/* Breath bubbles from the mouth */}
              <div aria-hidden="true" className="pointer-events-none absolute left-[11%] top-[51%] z-10">
                {BUBBLES.map((b, i) => (
                  <span
                    key={i}
                    className="fx-bubble"
                    style={{ width: b.s, height: b.s, left: b.x, top: 0, ["--bx" as string]: `${b.bx}px`, ["--by" as string]: `${b.by}px`, ["--bd" as string]: `${b.bd}s`, ["--bl" as string]: `${b.bl}s` }}
                  />
                ))}
              </div>
              <MediaImage
                slot="hero/fish"
                alt="A fancy ornamental fish with a flowing blue and magenta tail"
                sizes="(min-width: 1024px) 64vw, 120vw"
                fit="contain"
                priority
                fallback={
                  <Guppy
                    variant="azure"
                    motion="swim"
                    label="A fancy ornamental guppy with a flowing blue and magenta tail"
                    className="h-full w-full"
                  />
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* Foreground plants, soft and close to camera */}
      <div data-hero-kelp-wrap aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[10]">
        <div data-g data-hero-kelp className="absolute -bottom-8 -left-10 w-[46vw] max-w-[460px] opacity-80 blur-[2px]">
          <Kelp seed={4} blades={8} />
        </div>
        <div data-g data-hero-kelp className="absolute -bottom-10 -right-14 hidden w-[36vw] max-w-[440px] opacity-90 blur-[1.5px] sm:block">
          <div className="-scale-x-100"><Kelp seed={12} blades={7} /></div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-44 bg-gradient-to-t from-abyss via-abyss/70 to-transparent" />
      <WaveDivider className="z-[26]" />

      {/* Brand label + scroll cue */}
      <p
        data-g
        data-hero-meta
        aria-hidden="true"
        className="vertical-label absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 text-[0.7rem] tracking-[0.5em] text-aqua/70 md:block lg:left-12"
      >
        THE ART OF AQUATIC LIFE
      </p>
      <a
        data-g
        data-hero-meta
        href="#farm"
        aria-label="Scroll to the next section"
        className="absolute bottom-7 left-1/2 z-[40] hidden -translate-x-1/2 flex-col items-center gap-3 text-xs text-foam/60 transition-colors hover:text-foam sm:flex"
      >
        Scroll
        <span className="relative block h-14 w-px overflow-hidden bg-foam/20">
          <span className="scroll-cue-line absolute inset-x-0 top-0 h-full bg-gradient-to-b from-transparent via-aqua to-transparent" />
        </span>
      </a>
    </section>
  );
}
