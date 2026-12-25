import type { FishKind } from "@/components/art/Fish";
import type { SceneKind } from "@/components/art/Scenes";

export type Category = {
  id: string;
  name: string;
  blurb: string;
  scene: SceneKind;
  fish: FishKind;
  /** Subject used in the pre-filled WhatsApp message. */
  enquiry: string;
};

/**
 * Sample categories - edit freely. They describe the kinds of fish shown on the farm's Instagram,
 * not live inventory or availability.
 */
export const categories: Category[] = [
  { id: "guppies", name: "Guppies", blurb: "Wide, flowing tails in colours that stop you mid-scroll.", scene: "guppy", fish: "guppy", enquiry: "your guppies" },
  { id: "goldfish", name: "Goldfish", blurb: "Calm, graceful, endlessly watchable.", scene: "goldfish", fish: "goldfish", enquiry: "your goldfish" },
  { id: "cichlids", name: "Cichlids", blurb: "Bold colour with real character.", scene: "cichlid", fish: "cichlid", enquiry: "your cichlids" },
  { id: "livebearers", name: "Livebearers", blurb: "Lively swimmers for a busy community tank.", scene: "livebearers", fish: "swordtail", enquiry: "your livebearers" },
  { id: "ornamental", name: "Ornamental Fish", blurb: "Showpieces for a statement tank.", scene: "angelfish", fish: "angelfish", enquiry: "your ornamental fish" },
  { id: "other", name: "Other Aquatic Species", blurb: "Small wonders for every corner of the tank.", scene: "tetras", fish: "tetra", enquiry: "your other aquatic species" },
];
