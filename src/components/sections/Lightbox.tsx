"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Scene } from "@/components/art/Scenes";
import { MediaImage } from "@/components/ui/MediaImage";
import type { GalleryItem } from "@/data/gallery";
import { useFocusTrap } from "@/hooks/useFocusTrap";

type Props = { items: GalleryItem[]; index: number; onClose: () => void; onChange: (i: number) => void };

export function Lightbox({ items, index, onClose, onChange }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  useFocusTrap(panel, true, onClose);
  const item = items[index];
  const step = (d: number) => onChange((index + d + items.length) % items.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-abyss/90 p-4 backdrop-blur-lg sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div ref={panel} role="dialog" aria-modal="true" aria-label={`Gallery: ${item.caption}`} className="relative w-full max-w-[68rem]">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/3] max-h-[74vh] w-full overflow-hidden bg-deep sm:aspect-[3/2]"
        >
          <MediaImage
            slot={`gallery/${item.id}`}
            alt={item.alt}
            sizes="(min-width: 1100px) 1088px, 92vw"
            fit="contain"
            fallback={<Scene kind={item.scene} className="h-full w-full" />}
          />
        </motion.div>

        <div className="mt-4 flex items-center justify-between gap-4 text-foam">
          <p className="font-display text-xl sm:text-2xl">{item.caption}</p>
          <p className="text-sm text-foam/55" aria-live="polite">{index + 1} / {items.length}</p>
        </div>

        <button type="button" onClick={onClose} aria-label="Close gallery" className="absolute -top-3 right-0 flex h-11 w-11 -translate-y-full items-center justify-center rounded-full border border-foam/25 text-foam transition-colors hover:bg-foam hover:text-abyss sm:-right-14 sm:top-0 sm:translate-y-0">
          <X className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="absolute left-2 top-[38%] flex h-11 w-11 items-center justify-center rounded-full bg-abyss/70 text-foam backdrop-blur transition-colors hover:bg-teal hover:text-abyss sm:-left-16 sm:bg-transparent sm:border sm:border-foam/25">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next image" className="absolute right-2 top-[38%] flex h-11 w-11 items-center justify-center rounded-full bg-abyss/70 text-foam backdrop-blur transition-colors hover:bg-teal hover:text-abyss sm:-right-16 sm:bg-transparent sm:border sm:border-foam/25">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </motion.div>
  );
}
