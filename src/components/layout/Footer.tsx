import { MapPin, MessageCircle } from "lucide-react";
import { Tetra } from "@/components/art/Fish";
import { Kelp } from "@/components/art/Plants";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { LogoMark } from "@/components/ui/Logo";
import { navLinks, siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate overflow-hidden bg-abyss">

      <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 -left-10 w-64 opacity-[0.16] sm:w-80"><Kelp seed={61} blades={6} animate={false} /></div>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-10 w-64 -scale-x-100 opacity-[0.16] sm:w-80"><Kelp seed={63} blades={6} animate={false} /></div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-24 h-14 overflow-hidden">
        <div className="fx-drift absolute left-0 top-1 w-11 opacity-30" style={{ ["--dd" as string]: "80s" }}><div className="-scale-x-100"><Tetra motion="css" /></div></div>
        <div className="fx-drift absolute left-0 top-7 w-8 opacity-20" style={{ ["--dd" as string]: "110s", ["--dl" as string]: "-40s" }}><div className="-scale-x-100"><Tetra motion="css" /></div></div>
        <div className="fx-drift absolute left-0 top-4 w-9 opacity-25" style={{ ["--dd" as string]: "95s", ["--dl" as string]: "-60s", animationDirection: "reverse" }}><Tetra motion="css" /></div>
      </div>

      <div className="relative mx-auto grid max-w-[96rem] gap-14 px-5 pb-10 pt-20 sm:px-8 md:grid-cols-12 lg:px-12">
        <div className="md:col-span-5">
          <a href="#home" className="inline-flex items-center gap-4" aria-label={`${siteConfig.name} - back to top`}>
            <LogoMark className="h-20 w-20" />
            <span className="font-display text-3xl leading-none text-foam">{siteConfig.name}</span>
          </a>
          <p className="mt-6 max-w-[28rem] text-foam/60">
            Ornamental fish and aquatic products, chosen with care and shared with people who love a beautiful tank.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-foam/60">
            <MapPin className="h-[1.05rem] w-[1.05rem] text-gold" aria-hidden="true" />
            {siteConfig.location}
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <h2 className="font-sans text-sm font-medium tracking-wide text-foam/50">Explore</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={l.href} className="text-foam/80 transition-colors hover:text-aqua">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-sans text-sm font-medium tracking-wide text-foam/50">Say hello</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-foam/80 transition-colors hover:text-aqua">
                <InstagramIcon className="h-[1.1rem] w-[1.1rem]" /> {siteConfig.instagramHandle}
              </a>
            </li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-foam/80 transition-colors hover:text-aqua">
                <MessageCircle className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" /> Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-aqua/10">
        <div className="mx-auto flex max-w-[96rem] flex-col items-start justify-between gap-3 px-5 py-6 text-sm text-foam/45 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <p>&copy; {year} {siteConfig.name}. All rights reserved.</p>
          <p>Ornamental fish &amp; aquatic products</p>
        </div>
      </div>
    </footer>
  );
}
