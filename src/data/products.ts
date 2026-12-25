import type { FishKind } from "@/components/art/Fish";

export type Product = {
  id: string;
  name: string;
  description: string;
  fish: FishKind;
  variant?: string;
  /** Leave null until the owner confirms pricing. A string such as "₹150" is displayed as-is. */
  price: string | null;
  /** Free text shown on the card. Change per product once stock is known (e.g. "In stock"). */
  availability: string;
  /** Subject used in the pre-filled WhatsApp message. */
  enquiry: string;
};

export const PRICE_PLACEHOLDER = "Price on request";
export const AVAILABILITY_PLACEHOLDER = "Ask for availability";

/**
 * Sample showcase. Names are illustrative; prices and availability are intentionally not set.
 * Update `price` and `availability` per product when real details are confirmed.
 */
export const products: Product[] = [
  {
    id: "fancy-guppy",
    name: "Fancy Guppy",
    description: "Wide, flowing tails in saturated colour. A small fish with a very big presence.",
    fish: "guppy",
    variant: "azure",
    price: null,
    availability: AVAILABILITY_PLACEHOLDER,
    enquiry: "the Fancy Guppy",
  },
  {
    id: "fancy-goldfish",
    name: "Goldfish",
    description: "Soft, sweeping fins and an unhurried glide. A classic that never gets old.",
    fish: "goldfish",
    price: null,
    availability: AVAILABILITY_PLACEHOLDER,
    enquiry: "your Goldfish",
  },
  {
    id: "electric-blue-cichlid",
    name: "Electric Blue Cichlid",
    description: "A deep metallic blue that catches every bit of light in the tank.",
    fish: "cichlid",
    price: null,
    availability: AVAILABILITY_PLACEHOLDER,
    enquiry: "the Electric Blue Cichlid",
  },
  {
    id: "premium-livebearers",
    name: "Premium Livebearers",
    description: "Sleek, active swimmers in warm flame and lemon tones.",
    fish: "swordtail",
    variant: "flame",
    price: null,
    availability: AVAILABILITY_PLACEHOLDER,
    enquiry: "your Premium Livebearers",
  },
];
