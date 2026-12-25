"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CornerDownLeft, Search, X } from "lucide-react";
import { categories } from "@/data/collections";
import { products } from "@/data/products";
import { useFocusTrap } from "@/hooks/useFocusTrap";

type Result = { label: string; group: string; href: string };

const index: Result[] = [
  ...categories.map((c) => ({ label: c.name, group: "Collection", href: "#collection" })),
  ...products.map((p) => ({ label: p.name, group: "Featured", href: "#featured" })),
  { label: "Why choose us", group: "Section", href: "#why" },
  { label: "Our farm", group: "Section", href: "#farm" },
  { label: "Gallery", group: "Section", href: "#gallery" },
  { label: "Enquire on WhatsApp", group: "Section", href: "#contact" },
];

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  useFocusTrap(panel, true, onClose);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? index.filter((r) => r.label.toLowerCase().includes(q)) : index.slice(0, 8);
  }, [query]);

  const go = (r?: Result) => {
    if (!r) return;
    onClose();
    // Let the dialog unmount (and restore scroll) before jumping.
    window.setTimeout(() => { window.location.hash = r.href; }, 30);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-abyss/70 px-4 pt-[14vh] backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        className="w-full max-w-xl overflow-hidden border border-aqua/20 bg-deep shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
        initial={{ y: -16, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: -10, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
      >
        <div className="flex items-center gap-3 border-b border-aqua/15 px-5">
          <Search className="h-5 w-5 text-teal" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setCursor(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(c + 1, results.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
              if (e.key === "Enter") go(results[cursor]);
            }}
            placeholder="Search fish, categories or sections"
            aria-label="Search"
            className="h-16 flex-1 bg-transparent text-base text-foam placeholder:text-foam/40 focus:outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="rounded-full p-2 text-foam/60 transition-colors hover:text-foam">
            <X className="h-5 w-5" />
          </button>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto py-2" role="listbox" aria-label="Search results">
          {results.length === 0 && <li className="px-5 py-8 text-center text-sm text-foam/60">Nothing matches that yet. Try &ldquo;guppy&rdquo; or &ldquo;gallery&rdquo;.</li>}
          {results.map((r, i) => (
            <li key={`${r.group}-${r.label}`} role="option" aria-selected={i === cursor}>
              <button
                type="button"
                onMouseEnter={() => setCursor(i)}
                onClick={() => go(r)}
                className={`flex w-full items-center justify-between px-5 py-3 text-left transition-colors ${i === cursor ? "bg-teal/10 text-foam" : "text-foam/75"}`}
              >
                <span>{r.label}</span>
                <span className="flex items-center gap-2 text-xs text-foam/45">
                  {r.group}
                  {i === cursor && <CornerDownLeft className="h-3.5 w-3.5 text-teal" aria-hidden="true" />}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
