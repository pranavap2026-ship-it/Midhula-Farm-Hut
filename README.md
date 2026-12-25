# Midhula Farm Hut - homepage

"A Living World Beneath the Surface." A cinematic underwater homepage for an ornamental fish farm.
Next.js (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Framer Motion · Lucide.

## Run it

```bash
npm install
cp .env.example .env.local     # then fill in the values below
npm run dev                    # http://localhost:3000
npm run build && npm start     # production
```

## Before you show the client

1. **WhatsApp number** - `.env.local` is pre-filled with the number shown in the Instagram bio (`8129120437`) with India's `91` added.
   **Confirm it with the owner**, then change `NEXT_PUBLIC_WHATSAPP_NUMBER` if needed (digits only, country code first).
   If it is ever left empty, enquiry buttons open WhatsApp with the message pre-filled and let the visitor pick the contact.
   Nothing is hard-coded. The link builder is `src/lib/whatsapp.ts`.
2. **Site URL** - set `NEXT_PUBLIC_SITE_URL` for correct SEO / social previews.
3. **Photos** - see below. The logo is already in (`public/brand/logo.png`, cut from the Instagram screenshot: swap in the original file for a sharper result). Photo slots without a file show built-in illustrated stand-ins.

## Photos and logo: drop files in, nothing else to change

Every image is a named slot. Put a file with the slot's name in `public/` and it is used automatically on the next
dev reload / build (formats: avif, webp, jpg, png; svg for the logo). Empty slots show the built-in illustrations.

| Slot | File path | Notes |
| --- | --- | --- |
| Logo | `public/brand/logo.png` (or svg/webp) | In place. Used in the navbar, footer and favicon (`src/app/icon.png`) |
| Hero fish | `public/images/hero/fish.png` | Transparent cut-out, facing left, about 2400 px wide |
| Farm photo | `public/images/farm/intro.jpg` | Portrait (4:5) |
| Categories | `public/images/collection/<id>.jpg` | `guppies`, `goldfish`, `cichlids`, `livebearers`, `ornamental`, `other` |
| Products | `public/images/products/<id>.png` | Transparent cut-outs: `fancy-guppy`, `fancy-goldfish`, `electric-blue-cichlid`, `premium-livebearers` |
| Gallery | `public/images/gallery/g1.jpg` ... `g9.jpg` | Any aspect ratio; tiles crop with `object-cover`, the lightbox shows the full image |

Logo accent colours (magenta / green / blue / silver) are tokens in `src/app/globals.css`, sampled from the badge.

## Editing content

| What | Where |
| --- | --- |
| Name, Instagram, nav links, default WhatsApp message | `src/config/site.ts` |
| Six collection categories | `src/data/collections.ts` |
| Featured products: **price** and **availability** are `null` / placeholder until confirmed | `src/data/products.ts` |
| "Care in Every Detail" blocks | `src/data/features.ts` |
| Gallery items, captions and grid placement | `src/data/gallery.ts` |

Sample categories and products are illustrative. No stock, prices or availability are claimed anywhere.

## Structure

```
src/
  app/            layout (fonts, SEO, JSON-LD), page, globals.css (tokens + ambient motion), icon, robots, sitemap
  components/
    layout/       Navbar (glass-on-scroll, active indicator, mobile menu), SearchDialog, Footer
    sections/     Hero, Intro, Collection, Featured, WhyUs, Gallery (+Lightbox), Enquire
    fx/           Underwater (rays + caustics), Particles (canvas), MagneticButton, MotionBoot
    art/          Illustrated fish, plants and scenes (stand-ins for photo slots)
    ui/           Logo, MediaImage / MediaProvider (photo slots), InstagramIcon
  data/ config/ lib/ hooks/
```

## Motion

- **Swimming engine** (`src/lib/swim.ts`): hero, product and enquiry fish bend as one body. Every tagged shape is sampled once, then warped each frame by a travelling wave that grows toward the tail, with the tail fan whipping behind and the fins trailing. Scales and spots move as rigid pieces, which keeps it cheap. It only runs while a fish is on screen, at 30 fps, and a frame-time governor halves the rate and then stops it on struggling devices (low-memory devices skip it). Small background fish use light CSS fin loops.
- **GSAP + ScrollTrigger:** loading-screen hand-off, hero word reveal, fish entrance, layered scroll/pointer parallax, image curtains, staggered tiles, icons that draw themselves, magnetic buttons.
- **Atmosphere:** light rays, caustics, particles, a bubble trail from the hero fish's mouth, a light sweep through the headline, a drifting school, animated water-surface dividers, and a scroll-progress line led by a small fish.
- Ambient loops are CSS (compositor transforms). Particles pause off-screen and when the tab is hidden.
- `prefers-reduced-motion`: no loading screen, no GSAP, no swimming, loops disabled, everything in its final state.
- Rule of thumb in the code: GSAP owns `transform` on animated elements, so positioning uses margins / `top` / inner wrappers instead of Tailwind `translate` or `scale` on those same elements.
- Drawing a new fish? Tag every shape with `data-flow` (`body`, `tail`, `dorsal`, `anal`, `pectoral`, `anchor`, `rigid`) and give it a `Rig`; see `src/components/art/Fish.tsx`. Avoid CSS `drop-shadow` and SVG blur filters on swimming fish: they are repainted every frame.

## Accessibility and quality

Skip link, landmarks, labelled dialogs with focus trapping (menu, search, lightbox), Esc / arrow-key support, visible focus styles,
`aria-current` on navigation, decorative art hidden from assistive tech. No horizontal overflow at 390 px or 1440 px; no console output.
