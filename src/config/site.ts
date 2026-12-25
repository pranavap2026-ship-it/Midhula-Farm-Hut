/**
 * Single source of truth for brand details.
 * Contact details are read from environment variables and are never hard-coded.
 */
export const siteConfig = {
  name: "Midhula Farm Hut",
  shortName: "Midhula",
  tagline: "The art of aquatic life",
  description:
    "Midhula Farm Hut is an ornamental fish farm and aquatic products business. Explore guppies, goldfish, cichlids, livebearers and more, and enquire directly on WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  instagram: "https://www.instagram.com/midhula_farm_hut/",
  instagramHandle: "@midhula_farm_hut",
  /** From the Instagram bio. */
  location: "Nooluvally, Thrissur, Kerala",
  /** Digits only, international format. Empty until the owner provides it. */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  defaultEnquiry:
    "Hello Midhula Farm Hut, I would like to enquire about your ornamental fish collection.",
} as const;

export const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Explore Fish", href: "#collection", id: "collection" },
  { label: "Our Farm", href: "#farm", id: "farm" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export type NavLink = (typeof navLinks)[number];
