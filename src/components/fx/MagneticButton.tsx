"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap } from "@/lib/gsap";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "gold";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
};

const styles = {
  primary:
    "bg-teal text-abyss hover:bg-aqua shadow-[0_10px_40px_-10px_rgb(0_184_169/0.7)]",
  ghost:
    "border border-foam/30 bg-foam/[0.04] text-foam backdrop-blur-sm hover:border-aqua/70 hover:bg-foam/10",
  gold: "bg-gold text-abyss hover:bg-[#ecd08f] shadow-[0_10px_40px_-12px_rgb(215_181_109/0.7)]",
} as const;

/** Pill button that leans toward the cursor (fine pointers only, off for reduced motion). */
export function MagneticButton({ href, children, variant = "primary", external, className = "", ariaLabel, onClick }: Props) {
  const zone = useRef<HTMLSpanElement>(null);
  const btn = useRef<HTMLAnchorElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const z = zone.current, b = btn.current, l = label.current;
    if (!z || !b || !l) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { gsap } = getGsap();
    const bx = gsap.quickTo(b, "x", { duration: 0.7, ease: "power3.out" });
    const by = gsap.quickTo(b, "y", { duration: 0.7, ease: "power3.out" });
    const lx = gsap.quickTo(l, "x", { duration: 0.5, ease: "power3.out" });
    const ly = gsap.quickTo(l, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = b.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      bx(dx * 0.26); by(dy * 0.36); lx(dx * 0.1); ly(dy * 0.16);
    };
    const leave = () => { bx(0); by(0); lx(0); ly(0); };
    z.addEventListener("pointermove", move);
    z.addEventListener("pointerleave", leave);
    return () => {
      z.removeEventListener("pointermove", move);
      z.removeEventListener("pointerleave", leave);
      gsap.set([b, l], { clearProps: "transform" });
    };
  }, []);

  return (
    <span ref={zone} className="-m-4 inline-flex p-4">
      <a
        ref={btn}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-[0.95rem] font-medium tracking-wide transition-colors duration-300 will-change-transform ${styles[variant]} ${className}`}
      >
        <span ref={label} className="inline-flex items-center gap-2.5">{children}</span>
      </a>
    </span>
  );
}
