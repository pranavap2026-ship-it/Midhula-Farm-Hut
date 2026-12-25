import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionBoot } from "@/components/fx/MotionBoot";
import { Preloader } from "@/components/ui/Preloader";
import { Collection } from "@/components/sections/Collection";
import { Enquire } from "@/components/sections/Enquire";
import { Featured } from "@/components/sections/Featured";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { WhyUs } from "@/components/sections/WhyUs";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-teal px-5 py-3 font-medium text-abyss focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Preloader />
      <Navbar />
      <main id="main">
        <Hero />
        <Intro />
        <Collection />
        <Featured />
        <WhyUs />
        <Gallery />
        <Enquire />
      </main>
      <Footer />
      {/* Must stay last: releases the pre-animation guard once every section has set its start state. */}
      <MotionBoot />
    </>
  );
}
