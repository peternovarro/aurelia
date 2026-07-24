# AURELIA

*An evening, considered.*

A production-grade demonstration website for a fictional contemporary fine-dining
restaurant — quiet luxury, warm darkness, one signature WebGL still life, and a
conversion path built around table reservations.

Built with **Next.js (App Router) · TypeScript strict · Tailwind CSS v4 ·
React Three Fiber · GSAP ScrollTrigger · Lenis**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

Quality gates:

```bash
npm run lint
npx tsc --noEmit
```

## Pages

`/` · `/menu` · `/restaurant` · `/private-dining` · `/gifts` · `/reservations` ·
`/contact` · `/legal/{privacy,cookies,terms,accessibility}` · custom 404 ·
`/sitemap.xml` · `/robots.txt` · text downloads at `/menu/download` and
`/private-dining/brochure`.

## Architecture

```
src/
  content/          # every fact and line of copy (site, menus, pages, knowledge)
  lib/adapters/     # reservations, payments, concierge, analytics boundaries
  components/
    motion/         # single animation system (Lenis + GSAP ScrollTrigger)
    three/          # lazy-loaded hero scene + static fallback
    layout/ ui/ forms/ concierge/
  app/              # routes, metadata, JSON-LD, sitemap, robots, OG image
```

See [IMPLEMENTATION.md](./IMPLEMENTATION.md) for design decisions, performance
notes and the exact integration points.

## Deployment

Any Node 20+ host or Vercel. No environment variables are required for the
demonstration build. Before going live:

1. Set the real domain in `src/content/site.ts` (`site.url`).
2. Connect real providers in `src/lib/adapters/` (booking, Stripe, email, AI).
3. Replace `MediaFrame` placeholders with commissioned photography.
4. Have the legal pages completed by a qualified adviser.

AURELIA is fictional. All names, suppliers and details are placeholders.
