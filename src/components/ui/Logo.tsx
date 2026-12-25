"use client";

import Image from "next/image";
import { useId } from "react";
import { useMedia } from "./MediaProvider";

/**
 * Brand mark. Uses the supplied logo from /public/brand/logo.(svg|png|webp) when present,
 * otherwise a drawn emblem in the logo's magenta / green / blue / silver accents.
 */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const src = useMedia("brand/logo");
  if (src) {
    return (
      <span className={`relative inline-block shrink-0 rounded-full ring-1 ring-aqua/25 ${className}`}>
        <Image src={src} alt="" fill sizes="64px" className="rounded-full object-contain" priority />
      </span>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0368c" />
          <stop offset="0.55" stopColor="#2f86ff" />
          <stop offset="1" stopColor="#7bd96a" />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5f7f5" />
          <stop offset="1" stopColor="#a9b9bd" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29.5" fill="#0b1a1e" stroke={`url(#${id}r)`} strokeWidth="3" />
      <path d="M13,33 C19,22 34,20 44,30 L53,22 C51,28 51,36 53,42 L44,35 C34,45 19,43 13,33 Z" fill={`url(#${id}s)`} />
      <path d="M21,25 C27,21 35,22 40,27" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <circle cx="21" cy="30" r="2" fill="#080e12" />
      <path d="M22,50 C26,45 30,45 32,50 C34,45 38,45 42,50" stroke="#7bd96a" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
