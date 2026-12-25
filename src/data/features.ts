import { Fish, Droplets, Layers, MessagesSquare, type LucideIcon } from "lucide-react";

export type Feature = { title: string; body: string; icon: LucideIcon };

export const features: Feature[] = [
  {
    title: "Carefully Selected Fish",
    body: "We look for colour, shape and an active, healthy appearance, so what comes home with you is a pleasure to watch.",
    icon: Fish,
  },
  {
    title: "Quality-Focused Care",
    body: "Clean water, steady routines and close attention are part of everyday life on the farm.",
    icon: Droplets,
  },
  {
    title: "Variety of Aquatic Life",
    body: "Guppies, goldfish, cichlids, livebearers and more, with something for every tank and every taste.",
    icon: Layers,
  },
  {
    title: "Customer-Friendly Support",
    body: "Ask us anything on WhatsApp. We are happy to talk through fish, tank mates and what suits your setup.",
    icon: MessagesSquare,
  },
];
