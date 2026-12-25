"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Search } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { LogoMark } from "@/components/ui/Logo";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Tetra } from "@/components/art/Fish";
import { SearchDialog } from "./SearchDialog";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [active, setActive] = useState<string>("home");
  const menu = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);

  useFocusTrap(menu, open, () => setOpen(false));

  // Transparent at the top, dark glass once the page moves.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section indicator. Sections without their own nav item belong to the nearest one.
  useEffect(() => {
    const belongsTo: Record<string, string> = {
      home: "home", farm: "farm", collection: "collection", featured: "collection", why: "collection", gallery: "gallery", contact: "contact",
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(belongsTo[e.target.id] ?? "home")),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    Object.keys(belongsTo).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  // Lock page scroll behind the open menu.
  useEffect(() => {
    document.documentElement.style.overflow = open || searching ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open, searching]);

  const chat = whatsappUrl();

  return (
    <>
      <header ref={header} className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${scrolled && !open ? "glass-dark" : "border-b border-transparent"}`}>
        <div className="mx-auto flex h-[4.5rem] max-w-[96rem] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
          <a href="#home" onClick={() => setOpen(false)} className="flex items-center gap-3" aria-label={`${siteConfig.name} - home`}>
            <LogoMark className="h-11 w-11 sm:h-[3.4rem] sm:w-[3.4rem]" />
            <span className="font-display text-[1.05rem] leading-none tracking-tight text-foam sm:text-[1.2rem]">{siteConfig.name}</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => {
                const on = active === l.id;
                return (
                  <li key={l.id} className="relative">
                    <a
                      href={l.href}
                      aria-current={on ? "true" : undefined}
                      className={`relative block px-4 py-2 text-[0.92rem] transition-colors duration-300 ${on ? "text-foam" : "text-foam/65 hover:text-foam"}`}
                    >
                      {l.label}
                      {on && (
                        <motion.span
                          layoutId="nav-indicator"
                          className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-teal via-aqua to-teal"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearching(true)}
              aria-label="Search"
              className="flex h-11 w-11 items-center justify-center rounded-full text-foam/80 transition-colors hover:bg-foam/10 hover:text-foam"
            >
              <Search className="h-[1.2rem] w-[1.2rem]" />
            </button>
            <a
              href={chat}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-teal/50 bg-teal/10 px-5 py-2.5 text-[0.9rem] text-foam transition-colors duration-300 hover:bg-teal hover:text-abyss sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
            >
              <span className={`absolute h-px w-6 bg-foam transition-transform duration-500 ease-water ${open ? "translate-y-0 rotate-45" : "-translate-y-[5px]"}`} />
              <span className={`absolute h-px w-6 bg-foam transition-transform duration-500 ease-water ${open ? "translate-y-0 -rotate-45" : "translate-y-[5px]"}`} />
            </button>
          </div>
        </div>
        {/* Scroll progress: a small fish leads the line */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px">
          <div className="h-full origin-left bg-gradient-to-r from-teal to-aqua" style={{ transform: "scaleX(var(--p, 0))" }} />
          <div className="absolute bottom-[3px] w-7" style={{ left: "calc(var(--p, 0) * 100%)", transform: "translateX(-100%)" }}>
            <div className="-scale-x-100"><Tetra motion="css" /></div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menu}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-abyss px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "circle(0px at calc(100% - 2.75rem) 2.25rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.75rem) 2.25rem)" }}
            exit={{ clipPath: "circle(0px at calc(100% - 2.75rem) 2.25rem)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div aria-hidden="true" className="water-wash pointer-events-none absolute inset-0" />
            <ul className="relative space-y-1">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.18 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={active === l.id ? "true" : undefined}
                    className={`block py-2 font-display text-[clamp(2.4rem,11vw,3.6rem)] leading-tight tracking-tight ${active === l.id ? "text-aqua" : "text-foam"}`}
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div className="relative mt-10 flex flex-col gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <a href={chat} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-4 font-medium text-abyss">
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Chat on WhatsApp
              </a>
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-foam/25 px-6 py-4 text-foam">
                <InstagramIcon /> {siteConfig.instagramHandle}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{searching && <SearchDialog onClose={() => setSearching(false)} />}</AnimatePresence>
    </>
  );
}
