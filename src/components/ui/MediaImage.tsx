"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useMedia } from "./MediaProvider";

type Props = {
  slot: string;
  alt: string;
  /** Rendered when the slot has no photo yet (built-in illustrated artwork). */
  fallback: ReactNode;
  sizes: string;
  priority?: boolean;
  /** "cover" for photographs that fill a frame, "contain" for transparent cut-outs. */
  fit?: "cover" | "contain";
  className?: string;
};

export function MediaImage({ slot, alt, fallback, sizes, priority, fit = "cover", className = "" }: Props) {
  const src = useMedia(slot);
  if (!src) return <>{fallback}</>;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={`${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
    />
  );
}
