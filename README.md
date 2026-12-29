# MCS Group Corporate Website – Frontend Preview Environment

This directory (`mcs-group-frontend-preview/`) is a **completely isolated, frontend-only preview environment** built for limited user testing and UI/UX review before connecting the production backend.

> **Important:** This is **not** the production website. It uses mock JSON datasets (`src/data/mock/`), contains no `/api/*` backend routes or database connections, and sets `NEXT_PUBLIC_APP_MODE=preview`.

## Architecture
- **Mock Data (`src/data/mock/`):**
  - `engineering-services.json`, `engineering-projects.json` (empty by default to avoid fake projects),
  - `travel-services.json`, `destinations.json`, `travel-packages.json`,
  - `vitanature-categories.json`, `vitanature-products.json` (`[DEMO RECORD]` placeholder UI specs only), `vitanature-enquiries.json` (`[DEMO]` records),
  - `testimonials.json` (empty to avoid fake reviews), `dashboard-statistics.json` (demo figures), `sample-enquiries.json` (clearly tagged `[DEMO]` records).
- **Data Access Abstraction (`src/services/`):**
  - `data-provider.ts` – Enforces `MockDataProvider` in preview mode and blocks `LiveApiProvider`.
  - `mock/mock-provider.ts` – Serves mock JSON data + temporary browser `localStorage` demo form storage.
  - `api/live-api-provider.ts` – Inactive stub matching Phase 4 contracts.
- **UI Indicators:**
  - Persistent `PreviewBanner` (`MCS GROUP WEBSITE – PREVIEW VERSION`).
  - Animated MCS Engineering blueprint preloader on initial page loads; included in static exports such as GitHub Pages and shortened for reduced-motion preferences.
  - All public page sections use scroll-up/down reveals via `ScrollRevealSections`; reduced-motion preferences are respected and `/admin` is excluded.
  - Engineering, Ceylon Travels and VitaNature heroes use lighter overlays so their background photos are more visible.
  - About-page vision/mission and business-structure cards reveal in sequence while connector lines draw into the org chart; Engineering vision/mission and quality/EHS/project cards also animate.
  - Mobile quick-navigation tabs use a spring-sliding active pill and honor reduced-motion preferences.
  - Demo enquiry banners (`DEMO MODE: This is a test submission. Your enquiry has not been sent to MCS Group.`).
  - Demo Admin Dashboard (`/admin`) labeled `DEMO MODE – BACKEND NOT CONNECTED`.

## Setup & Scripts
**Prerequisite on PC:** Node.js v20+ LTS (`npm` included).

```powershell
Copy-Item .env.example .env.local -Force
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3001`.

Available scripts:
- `npm run dev` – Start local preview server on port `3001`
- `npm run preview:build` – Build preview bundle
- `npm run start` – Serve the built preview bundle locally on port `3001`
- `npm run typecheck` – Run TypeScript check
- `npm run lint` – Run ESLint
- `npm run test:smoke` – Verify required mock files and absence of backend secrets/routes

> **Static Export (GitHub Pages):** GitHub Pages requires a static export (`out/`). To export this preview statically, set `output: 'export'` and `images: { unoptimized: true }` (plus `basePath` for project sites), remove `headers()` in `next.config.ts`, and add `generateStaticParams()` to `src/app/vitanature/products/[slug]/page.tsx`.

## Available Routes
`/`, `/about`, `/engineering`, `/engineering/services`, `/engineering/services/[slug]`, `/engineering/projects`, `/travels`, `/travels/services`, `/travels/destinations`, `/travels/destinations/[slug]`, `/travels/packages`, `/travels/senior-tourism`, `/vitanature`, `/vitanature/products`, `/vitanature/products/fruit-products`, `/vitanature/products/dried-fruits`, `/vitanature/products/fruit-powders`, `/vitanature/products/beverages`, `/vitanature/products/green-nutrition`, `/vitanature/products/herbal-wellness`, `/vitanature/products/[slug]`, `/vitanature/markets`, `/vitanature/quality`, `/vitanature/enquiry`, `/contact`, `/privacy-policy`, `/admin` (Demo Admin UI).

## Access Protection & Private Deployment Notice
- `robots.ts` sets `Disallow: /` and `layout.tsx` emits `noindex, nofollow`.
- **Important Security Limitation:** `noindex` metadata alone does **not** restrict access to a public URL. If deploying online for selected testers, enable **hosting-layer access control** (such as Vercel Password Protection, Cloudflare Access, or HTTP Basic Auth) and never configure this preview build on the official production domain.

## Differences From the Main Full-Stack Project
- Zero `/api/*` endpoints, zero Supabase/PostgreSQL credentials, zero Resend email sending.
- Contact & Travel forms store temporary demo entries only in local browser storage and show a Demo Mode notice.
- `/admin` uses a simulated preview login rather than server-side Supabase Auth & RBAC.

## Transferring Accepted UI Changes Back to Main Project
Compare edited components under `src/components/` or `src/app/` against the root project and port UI refinements manually—**never** overwrite the root project's `src/lib/api/`, `src/app/api/`, or `supabase/` directories.
