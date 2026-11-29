# GPCCI Website — Next.js App Router Edition

The **German-Pakistan Chamber of Commerce & Industry (GPCCI)** website converted to **Next.js (App Router)** with full static export (`output: "export"`), **React 19**, **TypeScript**, **Bootstrap 5**, **Bootstrap Icons**, and **GSAP 3 + ScrollTrigger** across **all 117 pages**.

## Key Features

- **All 117 Pages on Next.js App Router:** Homepage (`src/app/page.tsx`) and 116 statically generated inner routes (`src/app/[slug]/page.tsx` via `generateStaticParams`).
- **Native React Navigation & Footer (`src/components/SiteHeader.tsx`, `SiteFooter.tsx`):** Next.js `<Link>` client-side routing, active route highlighting, sticky header, split-shutter GSAP preloader, mobile sliding drawer with nested subpanels, and mobile footer accordions.
- **Unified GSAP 3 + ScrollTrigger Engine (`src/components/ClientEffects.tsx`):** Properly scoped with `gsap.context()` and torn down on route changes — hero slider, showcase tabs, video theater & YouTube click-to-play, member directory search & A–Z filter, events search, gallery lightbox & carousels, contact form validation, and scroll reveals.
- **GitHub Pages Ready:** Configured with `output: "export"`, `trailingSlash: true`, `NEXT_PUBLIC_BASE_PATH` support, and `.github/workflows/nextjs.yml`.

## Scripts

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and export all 117 static pages to ./out
```
