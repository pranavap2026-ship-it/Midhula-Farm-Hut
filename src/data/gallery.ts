import type { SceneKind } from "@/components/art/Scenes";

export type GalleryItem = {
  id: string; // matches the photo slot: public/images/gallery/<id>.(jpg|webp|png)
  caption: string;
  alt: string;
  scene: SceneKind;
  /** Grid placement: 2-column on mobile, 12-column from md up. Tiles tile with no gaps. */
  span: string;
};

export const gallery: GalleryItem[] = [
  { id: "g1", caption: "Colourful ornamental fish", alt: "A colourful ornamental guppy with a wide, flowing tail", scene: "guppy", span: "col-span-2 row-span-2 md:col-span-5 md:row-span-4" },
  { id: "g2", caption: "Farm tanks", alt: "Rows of lit fish tanks on the farm", scene: "tanks", span: "row-span-2 md:col-span-4 md:row-span-4" },
  { id: "g3", caption: "Aquatic products", alt: "Aquarium products and accessories", scene: "products", span: "md:col-span-3 md:row-span-2" },
  { id: "g4", caption: "Fish collections", alt: "A pair of goldfish in a planted tank", scene: "goldfish", span: "md:col-span-3 md:row-span-2" },
  { id: "g5", caption: "Packed with care", alt: "A fish packed in a water-filled bag", scene: "bag", span: "row-span-2 md:col-span-3 md:row-span-3" },
  { id: "g6", caption: "Tail detail", alt: "Close-up of a guppy tail", scene: "macro", span: "md:col-span-5 md:row-span-3" },
  { id: "g7", caption: "Cichlids", alt: "An electric blue cichlid swimming past plants", scene: "cichlid", span: "md:col-span-4 md:row-span-3" },
  { id: "g8", caption: "Ready for dispatch", alt: "Boxes packed and ready for dispatch", scene: "dispatch", span: "col-span-2 md:col-span-7 md:row-span-2" },
  { id: "g9", caption: "Livebearers", alt: "Colourful livebearers swimming together", scene: "livebearers", span: "col-span-2 md:col-span-5 md:row-span-2" },
];
