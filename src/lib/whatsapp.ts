import { siteConfig } from "@/config/site";

/**
 * Builds a WhatsApp click-to-chat URL with a pre-filled message.
 * - With a configured number: opens a chat with that number.
 * - Without one: opens WhatsApp's own contact picker with the message ready to send.
 */
export function whatsappUrl(
  message: string = siteConfig.defaultEnquiry,
  phone: string = siteConfig.whatsappNumber,
): string {
  const text = encodeURIComponent(message);
  const digits = phone.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}

export const enquiryAbout = (subject: string) =>
  `Hello Midhula Farm Hut, I would like to enquire about ${subject}.`;
