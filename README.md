# Urban Illusion Arena — Immersive Website Concept

A speculative, independently developed premium website concept for **Urban Illusion Arena**, an immersive entertainment destination in Owerri, Imo State, Nigeria.

> **Important:** This is an independent concept demonstration. It is **not** an official, commissioned, endorsed or launched website for Urban Illusion Arena. No testimonials, awards, visitor statistics, fictional attractions or fake availability are presented as verified facts.

The emotional goal of the concept is: **experience the brand before visiting the place.**

## Experience structure

The homepage is a single connected cinematic narrative:

1. **Arrival** — animated spiral identity, split-text reveal, atmospheric depth, scroll invitation.
2. **Crossing** — scroll-pinned portal transition with perspective, clip-path and depth layers; simplified on mobile.
3. **Introducing the arena** — editorial introduction, rotating spatial visual and brand pillars.
4. **Visual discovery** — asymmetrical CSS/SVG concept gallery with full-screen viewer.
5. **Social experience** — families, couples and friends positioning.
6. **Tickets** — premium admission card with verified pricing and timing information.
7. **Visit information** — address, opening hours, live Lagos open/closed status, lazy-loaded map, contact links and WhatsApp enquiry builder.
8. **Final invitation** — closing call to action and directions.

## Verified business information used

- Name: **Urban Illusion Arena**
- Tagline: **Lost in illusion, found in fun.**
- Created/operated by: **Urban Luxury Interior**
- Address: **#9 Mbari Street, Ikenegbu, Owerri, Imo State, Nigeria**
- Phone/WhatsApp: **07077014404**
- Email: **Urbanillusionzone@gmail.com**
- Instagram: **[@urban_illusion_arena](https://www.instagram.com/urban_illusion_arena/)**
- Pricing: **₦15,000 per person**; children aged 2 and above same price; children under 2 free
- Tour duration: **approximately one hour**
- Hours: Tue–Sat 10:00 AM–5:00 PM; Sun 10:00 AM–6:00 PM; Monday closed
- Walk-ins welcome; advance enquiries by WhatsApp; payment at the venue; no online payment

## Concept imagery

No authentic interior photography or official brand asset pack was supplied in the working directory. The hero, gallery and spatial visuals are **original SVG/canvas illustrative concept visuals** generated in code and clearly labelled as illustrative. They are not presented as photographs of the arena.

Replace them with official media when available:

- Official logo asset → `src/components/Nav.jsx`, `src/components/Footer.jsx` and hero visual
- Official interior photos → `src/components/Gallery.jsx` (`items` array and `ConceptArt`)
- Official signage installation video → add to `public/assets/videos/` and use in `Hero.jsx` / `Portal.jsx` if desired

Asset folders are reserved under `public/assets/`:

```text
public/assets/brand/
public/assets/images/
public/assets/videos/
public/assets/gallery/
public/assets/illustrations/
```

## Booking enquiry behaviour

The booking form collects a preferred date, visitor count and optional name, then opens WhatsApp with a prefilled enquiry message. It **does not** store personal information, show fake availability, accept payment, or claim a confirmed booking. The UI clearly states that the visit is not confirmed until the business acknowledges the arrangement.

## Architecture

```text
src/
  main.jsx                 # React entry
  App.jsx                  # App shell, Lenis smooth scroll, global ScrollTrigger cleanup
  index.css                # Tailwind import + design system + all component styles
  data.js                  # Verified business info, navigation, WhatsApp URL builder
  hooks/useMedia.js        # reduced-motion and media-query hooks
  components/
    Nav.jsx                # Transparent/scrolled nav, active section, animated mobile menu
    Hero.jsx               # Arrival scene + animated optical spiral canvas
    Portal.jsx             # Pinned crossing transition (desktop) / reduced mobile fallback
    About.jsx              # Brand introduction
    Gallery.jsx            # Asymmetrical concept gallery + lightbox
    Social.jsx             # Audience section
    Tickets.jsx            # Premium ticket presentation
    Visit.jsx              # Practical info, map, contact, booking anchor
    BookingForm.jsx        # WhatsApp enquiry builder
    Finale.jsx             # Closing invitation
    Footer.jsx             # Links and independent-concept notice
public/
  favicon.svg
  assets/images/og-cover.svg
```

## Technologies

- React 19 + Vite 8
- Tailwind CSS 4 (Vite plugin)
- GSAP 3 + ScrollTrigger + `@gsap/react` `useGSAP`
- Framer Motion for component transitions/mobile menu/lightbox
- Lenis for smooth scrolling (disabled for reduced motion)
- Lucide React icons

Three.js / React Three Fiber were intentionally **not** used: the optical visuals are native canvas/SVG, which keeps the experience fast, dependency-light and robust on mobile while still delivering the spatial illusion aesthetic.

## Motion system

- Central timing/easing tokens in `src/index.css` (`--ease-out`, `--ease-smooth`)
- Split-text reveals, staggered entrances, scroll-linked parallax, pinned perspective scene, rotating spiral/orbit elements, magnetic-feeling hover states
- All GSAP instances created via `useGSAP` with scoped cleanup; global ScrollTriggers killed on App unmount
- Lenis driven by GSAP ticker with `lagSmoothing(0)` and destroyed on cleanup per current Lenis/GSAP guidance (verified via Context7)
- `prefers-reduced-motion` disables smooth scroll and cinematic timelines, and CSS reduces transitions/animations
- Mobile uses simplified non-pinned portal animation

## Verification status

- `npm run lint` — passes with no warnings.
- `npm run build` — passes; Vite 8/Rolldown splits React, GSAP and Motion into separate cached chunks.
- Browser testing — Playwright MCP checks completed at desktop (1440×900) and mobile (390×844), including nav, mobile menu, gallery lightbox, booking enquiry, WhatsApp URL, reduced motion, external links and map loading. See final report in the handover conversation for the exact test results.

## Commands

```bash
npm install
npm run dev      # development server
npm run build    # production build
npm run preview  # preview production build
npm run lint     # oxlint
```

## Deployment

The site is a static SPA. Run `npm run build` and deploy the generated `dist/` directory to any static host (Netlify, Vercel, Cloudflare Pages, etc.). No backend, environment variables or secrets are required.

For production, confirm the custom domain, update Open Graph image/social URLs, and replace concept visuals with approved business media.

## Owner confirmation still required

- Official logo files and brand guidelines
- Authentic interior/experience photography or video
- Exact Google Maps place/link for the venue (currently a legitimate address-based search link, not invented coordinates)
- Preferred wording for booking arrangements and group sizes
- Whether the Facebook page URL should point to a specific profile
