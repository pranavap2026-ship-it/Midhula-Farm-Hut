import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MediaProvider } from "@/components/ui/MediaProvider";
import { siteConfig } from "@/config/site";
import { getMedia } from "@/lib/media";
import "./globals.css";

const fraunces = localFont({
  src: [
    { path: "./fonts/Fraunces-Full.woff2", style: "normal", weight: "100 900" },
    { path: "./fonts/Fraunces-Full-Italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const instrument = localFont({
  src: "./fonts/InstrumentSans.woff2",
  variable: "--font-instrument",
  display: "swap",
  weight: "400 700",
});

const title = `${siteConfig.name} | Ornamental Fish & Aquatic Products`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: ["ornamental fish", "aquarium fish", "guppies", "goldfish", "cichlids", "livebearers", "aquatic products", "fish farm", siteConfig.name],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    url: "/",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description: siteConfig.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080e12",
  colorScheme: "dark",
};

/** Hides animated elements until GSAP takes over; never applied for reduced motion, released after 8s as a failsafe. */
const animGuard = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-anim');setTimeout(function(){d.classList.remove('js-anim')},8000)}}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  sameAs: [siteConfig.instagram],
  address: { "@type": "PostalAddress", addressLocality: "Thrissur", addressRegion: "Kerala", addressCountry: "IN" },
  ...(siteConfig.whatsappNumber ? { telephone: `+${siteConfig.whatsappNumber}` } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const media = getMedia();
  return (
    <html lang="en" className={`${fraunces.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: animGuard }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <noscript>
          <style>{`.js-anim [data-g]{opacity:1!important}.js-anim [data-g-clip]{clip-path:none!important}`}</style>
        </noscript>
        <MediaProvider media={media}>{children}</MediaProvider>
      </body>
    </html>
  );
}
