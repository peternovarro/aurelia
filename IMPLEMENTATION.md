# AURELIA — Implementation Notes

A production-ready demonstration website for a fictional fine-dining restaurant.
Built with Next.js App Router, React Three Fiber and GSAP.

## Skills used

- **frontend-design** — art direction, typography discipline, restraint and self-critique process
- **react-three-fiber** (core-3d-animation) — hero scene architecture, useFrame patterns, performance guidance (DPR caps, frameloop control, no setState in the render loop)
- **gsap-scrolltrigger** (core-3d-animation) — scroll choreography, scrub patterns, Lenis integration, cleanup via `gsap.context`

## Design decisions

- **Palette** — exactly the six brief tokens: obsidian `#0A0A09`, charcoal `#151512`, ivory `#F1EBDD`, stone `#A59E90`, brass `#A88651`, wine `#3C171B`. Declared once in `globals.css` under Tailwind v4 `@theme`.
- **Type** — Fraunces (variable: opsz/SOFT/WONK axes) for display, Instrument Sans for body/UI. Both via `next/font` (self-hosted at build, OFL-licensed).
- **Signature element** — a procedural WebGL still life (lathe-turned ceramic plate, displaced linen plane, suspended ingredient forms, one thin brass ring) lit by a single warm key light. Fully procedural: no downloaded models or textures, so asset provenance is trivially clean and the 3D payload is geometry-only.
- **Motion architecture** — one system: GSAP + ScrollTrigger, with Lenis providing smooth scrolling through GSAP's ticker. No competing scroll libraries. Reveal choreography is driven by `data-reveal` / `data-reveal-line` attributes so server components stay server components.
- **Pinned sequence** — the hero: a 180vh wrapper with CSS-sticky content; ScrollTrigger scrubs scene separation, camera descent and light falloff across it. CSS sticky avoids GSAP pin-spacing layout shift.
- **Imagery** — deliberate decision **not** to ship stock photography. Placeholder frames (`MediaFrame`) are self-authored gradient compositions with captions marking what commissioned photography replaces them. No licensing exposure; the media layer is one component swap away from real photographs.

## Performance decisions

- 3D bundle is dynamically imported (`ssr: false`) and deferred ~400 ms so hero text and the Reserve CTA always paint first; a static gradient fallback renders underneath from SSR.
- WebGL feature detection before mount; `prefers-reduced-motion` mounts the static fallback only. The site is fully functional with no JS/WebGL at all (reveal states are opt-in via a `.motion-ok` class added at runtime).
- DPR capped at 1.75 (1.25 on ≤4-core devices), antialias off and lower geometry detail on weak devices, fog-limited draw distance, `frameloop="never"` via IntersectionObserver when the hero leaves the viewport. R3F disposes GL resources on unmount.
- Camera/light animation mutates refs in `useFrame` — no React state per frame.
- Everything else is static, server-rendered HTML; client components exist only for the header, motion provider, forms, concierge and hero.

## Integration boundaries (`src/lib/adapters/`)

| Adapter | Interface | Live provider to plug in |
| --- | --- | --- |
| `reservations.ts` | `ReservationProvider` | OpenTable / SevenRooms / ResDiary |
| `payments.ts` | `PaymentProvider` | Stripe Checkout (server route) |
| `concierge.ts` | `ConciergeProvider` | Claude API via server route, grounded in `content/knowledge.ts` |
| `analytics.ts` | `track()` | Plausible / GA4 — add consent UI before enabling cookies |

All demo adapters label themselves; no simulated action claims to be real.

## Content model

All copy, menus, hours, policies and concierge knowledge live in `src/content/`
(`site.ts`, `menus.ts`, `pages.ts`, `knowledge.ts`). Presentation components never
hard-code restaurant facts. Downloadable menu and private-dining documents are
generated from the same data (`/menu/download`, `/private-dining/brochure`).

## Remaining limitations

- Reservations, payments, enquiry email and the concierge run in labelled demonstration mode until providers are connected.
- Downloadables are plain text pending a designed, tagged-PDF pipeline.
- Placeholder art awaits commissioned photography (each frame is captioned with its intent).
- The map on Contact is an illustrative fallback with an OpenStreetMap link; embed a map provider (and consent flow) when a real address exists.
- `site.url` is a placeholder domain; set it before deploying for correct canonical/OG/sitemap URLs.
