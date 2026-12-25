"use client";

import { MessageCircle } from "lucide-react";
import { Angelfish, Tetra } from "@/components/art/Fish";
import { Underwater } from "@/components/fx/Underwater";
import { WaveDivider } from "@/components/fx/WaveDivider";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { siteConfig } from "@/config/site";
import { useGsapScope } from "@/hooks/useGsapScope";
import { whatsappUrl } from "@/lib/whatsapp";

export function Enquire() {
  const ref = useGsapScope<HTMLElement>(({ gsap }) => {
    gsap.fromTo("[data-enq-head]", { yPercent: 105, autoAlpha: 0 }, {
      yPercent: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out", stagger: 0.1,
      scrollTrigger: { trigger: "[data-enq-title]", start: "top 82%", once: true },
    });
    gsap.fromTo("[data-enq-fade]", { y: 26, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.14, delay: 0.2,
      scrollTrigger: { trigger: "[data-enq-title]", start: "top 80%", once: true },
    });
    gsap.fromTo("[data-enq-bubble]", { scale: 0.82, autoAlpha: 0 }, {
      scale: 1, autoAlpha: 1, duration: 1.6, ease: "elastic.out(1, 0.7)",
      scrollTrigger: { trigger: "[data-enq-bubble]", start: "top 85%", once: true },
    });
    gsap.to("[data-enq-fish]", { x: 38, y: -14, rotate: 2, duration: 4.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to("[data-enq-tetra]", { x: -60, duration: 6.5, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.8 });
  });

  return (
    <section id="contact" ref={ref} aria-labelledby="enquire-title" className="relative isolate overflow-hidden bg-[#06201e] py-28 sm:py-36 lg:py-44">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_80%_at_78%_50%,rgb(0_184_169/0.32),transparent_65%),radial-gradient(60%_60%_at_0%_100%,rgb(18_60_55/0.9),transparent_70%)]" />
      <Underwater rays={false} className="opacity-60" />

      <div className="relative mx-auto grid max-w-[96rem] items-center gap-20 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="lg:col-span-7">
          <h2 id="enquire-title" data-enq-title className="display-lg text-[clamp(2.6rem,5.8vw,5.4rem)]">
            {["Your Aquatic", "Journey Starts Here."].map((l) => (
              <span key={l} className="block overflow-hidden pb-[0.12em]"><span data-g data-enq-head className="block">{l}</span></span>
            ))}
          </h2>
          <p data-g data-enq-fade className="mt-8 max-w-[30rem] text-lg leading-relaxed text-foam/75">
            Found something you love? Connect with us directly and enquire about your favourite fish.
          </p>

          <figure data-g data-enq-fade className="mt-10 max-w-[29rem]">
            <blockquote className="relative rounded-2xl rounded-tl-sm border border-teal/30 bg-teal/10 px-5 py-4 text-[0.98rem] leading-relaxed text-foam/90">
              {siteConfig.defaultEnquiry}
            </blockquote>
            <figcaption className="mt-3 text-sm text-foam/50">This message is ready and waiting when WhatsApp opens. Change it however you like.</figcaption>
          </figure>
        </div>

        {/* A bubble you can click */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(32rem,86vw)] -translate-x-1/2 -translate-y-1/2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="ripple-ring absolute inset-0 rounded-full border border-aqua/40" style={{ animationDelay: `${-i * 1.8}s` }} />
            ))}
          </div>

          <div
            data-g
            data-enq-bubble
            className="relative aspect-square w-[min(28rem,80vw)] overflow-hidden rounded-full border border-aqua/30 bg-[radial-gradient(circle_at_32%_26%,rgb(156_233_217/0.35),rgb(0_184_169/0.18)_38%,rgb(8_46_47/0.9)_80%)] shadow-[0_40px_120px_-30px_rgba(0,184,169,0.6),inset_0_0_80px_rgba(156,233,217,0.12)]"
          >
            <div aria-hidden="true" className="absolute inset-[5%] -rotate-[8deg] rounded-full border-l-[3px] border-t-[3px] border-transparent [border-left-color:rgb(245_247_245/0.35)] [border-top-color:rgb(245_247_245/0.18)] blur-[1px] [mask-image:linear-gradient(135deg,#000_0%,transparent_45%)]" />
            <div data-enq-fish aria-hidden="true" className="absolute left-[8%] top-[18%] w-[72%]"><Angelfish motion="swim" className="h-full w-full" /></div>
            <div data-enq-tetra aria-hidden="true" className="absolute right-[10%] top-[58%] w-[16%] opacity-80"><Tetra /></div>
            <div data-enq-tetra aria-hidden="true" className="absolute right-[24%] top-[66%] w-[12%] opacity-60"><Tetra /></div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4">
              {[18, 30, 44, 58, 72, 82].map((l, i) => (
                <span key={l} className="fx-bubble bottom-[6%]" style={{ left: `${l}%`, width: 6 + (i % 3) * 4, height: 6 + (i % 3) * 4, ["--bx" as string]: `${(i % 2 ? 1 : -1) * 14}px`, ["--by" as string]: `-${150 + i * 24}px`, ["--bd" as string]: `${5 + i * 0.7}s`, ["--bl" as string]: `${-i * 1.3}s` }} />
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-[12%] flex justify-center">
              <MagneticButton href={whatsappUrl()} external variant="gold">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Enquire on WhatsApp
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
      <WaveDivider />
    </section>
  );
}
