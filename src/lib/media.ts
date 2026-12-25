import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Photo slots.
 *
 * Every image on the site is a named slot. Drop a file with the slot's name into /public
 * and it is picked up automatically at the next build / dev reload - no code changes.
 * Slots without a file render the built-in illustrated artwork instead.
 *
 *   public/brand/logo.(svg|png|webp)
 *   public/images/hero/fish.(png|webp)            transparent cut-out of the hero fish
 *   public/images/farm/intro.(jpg|webp)
 *   public/images/collection/<id>.(jpg|webp)      guppies, goldfish, cichlids, livebearers, ornamental, other
 *   public/images/products/<id>.(png|webp)        fancy-guppy, fancy-goldfish, electric-blue-cichlid, premium-livebearers
 *   public/images/gallery/<id>.(jpg|webp)         g1 ... g9
 */
const EXTENSIONS = ["avif", "webp", "jpg", "jpeg", "png", "svg"];

const SLOTS = [
  "brand/logo",
  "hero/fish",
  "farm/intro",
  ...["guppies", "goldfish", "cichlids", "livebearers", "ornamental", "other"].map((s) => `collection/${s}`),
  ...["fancy-guppy", "fancy-goldfish", "electric-blue-cichlid", "premium-livebearers"].map((s) => `products/${s}`),
  ...Array.from({ length: 9 }, (_, i) => `gallery/g${i + 1}`),
];

export type MediaMap = Record<string, string | null>;

export function getMedia(): MediaMap {
  const publicDir = path.join(process.cwd(), "public");
  const result: MediaMap = {};
  for (const slot of SLOTS) {
    const base = slot.startsWith("brand/") ? slot : `images/${slot}`;
    const ext = EXTENSIONS.find((e) => fs.existsSync(path.join(publicDir, `${base}.${e}`)));
    result[slot] = ext ? `/${base}.${ext}` : null;
  }
  return result;
}
