# Nour Zetona — Portfolio Master Spec & Antigravity Pro Handoff

Use this file as the single source of truth when building your portfolio in [Google Antigravity](https://antigravity.google/docs/models/) (**Orchestrator** mode). Drop it into the root of your project folder (and copy Section 2 into `ANTIGRAVITY.md`), then run the phased prompts in Section 8 in order.

---

## 1. Candidate Profile & Positioning

| Field | Value |
| :--- | :--- |
| **Full Name** | Nour Zetona |
| **Target Title** | Senior Frontend & UI Engineer |
| **Location** | Sharjah, United Arab Emirates |
| **Availability** | Open to full-time roles — **UAE (On-site / Hybrid in Dubai, Sharjah & UAE)** and **Global Remote** |
| **Email** | `nourzetona1994@gmail.com` |
| **Phone** | `+971 50 518 4410` (optional on site; include on downloadable CV) |
| **LinkedIn** | `https://www.linkedin.com/in/nour-zetona/` |
| **GitHub** | `[Insert personal GitHub URL created with nourzetona1994@gmail.com]` (keep company repos private) |
| **Education** | B.Sc. in Computer Engineering — Damascus University (2012 – 2017) |

### Experience Timeline (Verified from Profile)

- **Effective** — Frontend Developer (May 2024 – Present · UAE): Built the main websites for [QRHUB](https://qrhub.io/en/) and [Meno](https://qrhub.io/en/meno-digital-menu/) plus the multi-tenant Meno dynamic business/restaurant renderer (Next.js App Router, TypeScript, Tailwind CSS, REST APIs, ISR caching, Arabic/RTL, and Delivery vs. Pickup order logic).
- **Head2toes.ae** — Website Administrator (Nov 2020 – Present · UAE): Long-term ownership and administration of [Head2toes.ae](https://head2toes.ae/), a live UAE beauty & cosmetics e-commerce storefront with 4,000+ branded products.
- **Majarra (مجرة)** — WordPress Developer (Apr 2022 – Jan 2024 · UAE): Web development for [Majarra](https://manhom.com/en/companies/majarra/), one of MENA's largest Arabic digital knowledge networks (Harvard Business Review Arabia, MIT Technology Review Arabia, Popular Science Arabia, Manhom).
- **PowerLowCode** — Manager & Senior Web Developer (Apr 2021 – Apr 2023 · Dubai, UAE): Led web engineering delivery and team coordination across SaaS and client web builds.
- **UCG - L.L.C** — WordPress Developer (Aug 2020 – Mar 2021).
- **Tamyyoz Al-sharq** — WordPress Developer (Dec 2018 – Jul 2020 · Damascus, Syria).

---

## 2. `ANTIGRAVITY.md` Project Rules

Copy this section into `ANTIGRAVITY.md` at the root of your repository so every Antigravity agent and subagent enforces the exact same standards:

```markdown
# Project Rules: Nour Zetona Portfolio

## Stack & Free-Tier Guardrails
- Framework: Next.js (App Router) + Strict TypeScript + Tailwind CSS
- Animation: Framer Motion (`motion/react`) wrapped in `<MotionConfig reducedMotion="user">`
- 3D: Three.js via `@react-three/fiber` + `@react-three/drei`, lazy-loaded (`next/dynamic` with `ssr: false`) for Hero only
- Hosting: Vercel Hobby (free tier: 100 GB Fast Data Transfer/month, static assets in `public/`, server logic in Next.js Route Handlers)
- Database: Firebase Spark (Cloud Firestore ONLY — do NOT use Firebase Cloud Functions or Firebase Cloud Storage buckets, as both require the paid Blaze plan)

## Visual System — Precision Dark Editorial
- Canvas: `#09090B`
- Elevated Surface / Cards: `#111114`
- Hairline Borders: `rgba(255, 255, 255, 0.08)`
- Primary Text: `#FAFAFA`
- Muted Text: `#A1A1AA`
- Accent: `#3B82F6` (Electric Cobalt) with subtle `#10B981` live availability dot
- Fonts: `Geist` (EN UI), `IBM Plex Sans Arabic` (AR UI), `Geist Mono` (code, `⌘K`, metrics)

## Mandatory Engineering Standards
1. **Bilingual EN / Arabic RTL (`/en`, `/ar`)**:
   - Set `<html lang="en" dir="ltr">` or `<html lang="ar" dir="rtl">` dynamically.
   - Use Tailwind CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`, `start-*`, `end-*`) everywhere—never hardcode `ml-*`/`mr-*` or `text-left`/`text-right` on directional layouts.
   - Mirror directional arrows and horizontal Framer Motion slide offsets in RTL.
2. **Performance & WebGL Budget**:
   - Hero `<Canvas>` must cap `dpr={[1, 1.5]}`, pause rendering when scrolled out of viewport, and render a lightweight CSS radial mesh fallback on mobile/low-power devices or when `prefers-reduced-motion` is enabled.
   - Target Lighthouse 95+ Performance, 95+ Accessibility, 100 SEO.
3. **Confidentiality**:
   - Never fabricate live client restaurant URLs or link private company GitHub repositories.
   - Showcase Meno & QRHUB using sanitized architecture diagrams and interactive UI state visualizers.
4. **Testing, CI/CD & Docker**:
   - Include Vitest unit tests, Playwright E2E smoke tests (testing EN/AR switch and `Cmd+K`), `.github/workflows/ci.yml`, and a multi-stage production `Dockerfile`.
5. **Browser Verification**:
   - After every milestone, use Antigravity's browser tool to inspect both `/en` and `/ar` on desktop (1440px) and mobile (390px) with zero console errors.
```

---

## 3. Architecture & Free-Tier Constraints

| Layer | Technology | Free-Tier Rule |
| :--- | :--- | :--- |
| **Hosting & Edge** | [Vercel Hobby](https://vercel.com/docs/plans/hobby) | 100 GB Fast Data Transfer, 1M CDN requests, 100 deploys/day. Keep images compressed (WebP/AVIF) and pages statically generated (SSG/ISR). |
| **Database** | [Firebase Spark — Cloud Firestore](https://firebase.google.com/docs/firestore/quotas) | 1 GiB storage, 50,000 reads/day, 20,000 writes/day, 20,000 deletes/day free with no billing card. |
| **Server API** | Next.js Route Handlers (`/api/*`) | Replaces Firebase Cloud Functions (Blaze-only) for rate limiting, Zod validation, and Firestore writes. |
| **Static Media** | Repo `public/` folder | Replaces [Firebase Cloud Storage](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024) (new buckets require Blaze). |

---

## 4. Bilingual Portfolio Copy (EN & AR)

### English (`/en`)

- **Availability Pill:** `Open to Full-Time Roles · UAE (On-site / Hybrid) & Remote`
- **Hero Headline:** `Engineering fast, bilingual SaaS & e-commerce interfaces.`
- **Hero Subheadline:** `Senior Frontend & UI Engineer with 6+ years of experience building production Next.js App Router applications, multi-tenant renderers, and RTL-first web platforms—combining strict TypeScript architecture with tactile Framer Motion and WebGL craft.`
- **Primary CTAs:** `Explore Case Studies` · `Download CV` · `Press ⌘K`
- **About Summary:** `Based in Sharjah, UAE, with a Computer Engineering degree and 6+ years of production web experience across UAE agencies, SaaS ecosystems, e-commerce, and enterprise Arabic media. I specialize in turning complex product logic—like multi-tenant rendering, delivery/pickup checkout flows, and full EN/Arabic RTL design systems—into fast, maintainable interfaces.`
- **Contact Subtext:** `Based in Sharjah, UAE — open to full-time on-site, hybrid across the UAE, or global remote Senior Frontend Engineer roles.`

### Arabic (`/ar` · `dir="rtl"`)

- **Availability Pill:** `متاح لفرص دوام كامل · الإمارات (حضوري / هجين) وعن بُعد`
- **Hero Headline:** `أبني تطبيقات SaaS ومتاجر إلكترونية سريعة وثنائية اللغة.`
- **Hero Subheadline:** `مهندس واجهات أمامية أول بخبرة تتجاوز 6 سنوات في بناء تطبيقات Next.js App Router ومنصات متعددة المستأجرين وتجارب RTL عربية متقنة، مع دمج هندسة TypeScript الدقيقة بحركات Framer Motion وThree.js.`
- **Primary CTAs:** `استعرض المشاريع` · `تحميل السيرة الذاتية` · `اضغط ⌘K`
- **Contact Subtext:** `مقيم في الشارقة، الإمارات — متاح لفرص دوام كامل حضوري أو هجين داخل الإمارات، أو العمل عن بُعد عالمياً.`

---

## 5. Flagship Case Studies ("Under the Hood" Structure)

Each case study card opens a dedicated route (`/projects/[slug]`) with an interactive 4-tab **"Under the Hood"** switcher: **Overview → Architecture → Key Logic / Code → Impact & Stack**.

### Case Study 1 (Hero): Meno — Multi-Tenant Menu Renderer & Main Website

- **Public Link:** [Meno by QRHUB](https://qrhub.io/en/meno-digital-menu/)
- **Stack:** Next.js App Router, TypeScript, Tailwind CSS, REST APIs, ISR Caching, Arabic/RTL
- **Problem:** Restaurants, cafes, and product businesses need instant, mobile-first digital menus with direct WhatsApp ordering and per-business branding—without heavy POS integrations or slow page loads.
- **What You Built:** Both the main Meno product website and the **dynamic multi-tenant renderer** that generates each business/restaurant storefront on demand using ISR caching and REST API hydration.
- **Interactive Showcase — Delivery vs. Pickup Order Logic:** Build an interactive state-flow widget directly inside this case study demonstrating how you engineered branching checkout logic:
  - Switching between **Delivery** (requires address/zone validation, minimum order threshold, delivery fee calculation, live total recalculation) and **Pickup** (branch/time selection, zero delivery fee, streamlined validation).
  - Clean state synchronization between cart items, modifiers, RTL/LTR currency formatting, and structured WhatsApp order payload generation.

### Case Study 2: QRHUB — All-in-One Dynamic QR SaaS Website

- **Public Link:** [QRHUB](https://qrhub.io/en/)
- **Stack:** Next.js App Router, TypeScript, Tailwind CSS, SEO / Structured Metadata, Reusable Design System
- **Story:** Engineered the flagship web platform for a UAE QR SaaS ecosystem supporting 10+ dynamic products (vCard Plus, Landing Pages, Image Galleries, Video Playlists, Business Profiles) and multi-industry solution pages (Restaurants, Hospitality, Healthcare, Education, Retail).

### Case Study 3: Head2toes.ae — UAE Beauty & Cosmetics E-Commerce

- **Public Link:** [Head2toes.ae](https://head2toes.ae/)
- **Stack:** E-Commerce Architecture, Performance Optimization, Catalog Management, Checkout UX
- **Story:** 6+ years operating and scaling a live UAE online store serving 4,000+ branded cosmetics and beauty products—demonstrating long-term production ownership, catalog UX, and conversion stability.

### Case Study 4: Majarra (مجرة) — Enterprise Arabic/RTL Digital Media

- **Public Link:** [Majarra](https://manhom.com/en/companies/majarra/)
- **Stack:** Enterprise Arabic/RTL Web Engineering, Publishing Systems, High-Traffic Content UX
- **Story:** Nearly 2 years developing web experiences across MENA's premier Arabic knowledge network (Harvard Business Review Arabia, MIT Technology Review Arabia, Popular Science Arabia, Manhom)—proving deep Arabic typography and RTL engineering discipline.

---

## 6. Firebase Spark Schema & Security Rules

### Firestore Collections

- `stats/site`: `{ views: number, reactions: number, updatedAt: Timestamp }`
- `guestbook/{docId}`: `{ name: string, role: string, message: string, approved: boolean, createdAt: Timestamp }`
- `contacts/{docId}`: `{ name: string, email: string, message: string, createdAt: Timestamp }`

### `firestore.rules` (Lock Direct Client Writes)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /stats/site {
      allow read: if true;
      allow write: if false; // Writes handled exclusively by Next.js Route Handlers
    }
    match /guestbook/{docId} {
      allow read: if resource.data.approved == true;
      allow write: if false; // Validated & rate-limited via /api/guestbook
    }
    match /contacts/{docId} {
      allow read, write: if false; // Server-only via /api/contact
    }
  }
}
```

### Environment Variables (`.env.example`)

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
FIREBASE_ADMIN_PROJECT_ID=
FIREBASE_ADMIN_CLIENT_EMAIL=
FIREBASE_ADMIN_PRIVATE_KEY=
```

---

## 7. Recommended Folder Structure

```text
nour-zetona-portfolio/
├── ANTIGRAVITY.md
├── Dockerfile
├── .github/workflows/ci.yml
├── firestore.rules
├── src/
│   ├── app/
│   │   ├── [locale]/                 # /en and /ar with dir="ltr" / dir="rtl"
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── projects/[slug]/page.tsx
│   │   └── api/
│   │       ├── views/route.ts        # Atomic Firestore view/reaction counter
│   │       ├── guestbook/route.ts    # Zod + IP rate-limited guestbook
│   │       └── contact/route.ts      # Zod + honeypot contact form
│   ├── components/
│   │   ├── three/HeroCanvas.tsx      # Lazy-loaded R3F wireframe/shader scene
│   │   ├── motion/                   # MotionConfig, Reveal, MagneticButton
│   │   ├── command/CommandPalette.tsx # Cmd+K palette (cmdk)
│   │   ├── case-study/
│   │   │   ├── UnderTheHoodTabs.tsx
│   │   │   └── MenoOrderFlowDemo.tsx # Interactive Delivery vs. Pickup visualizer
│   │   └── layout/                   # Navbar, LocaleSwitcher, Footer
│   ├── content/
│   │   ├── projects.ts               # Bilingual EN/AR case study data
│   │   └── experience.ts             # Verified timeline data
│   └── lib/
│       ├── firebase-admin.ts
│       ├── rate-limit.ts
│       └── order-flow.ts             # Pure TS helper unit-tested with Vitest
└── tests/
    ├── unit/order-flow.test.ts       # Vitest
    └── e2e/portfolio.spec.ts         # Playwright (EN/AR + Cmd+K smoke tests)
```

---

## 8. Copy-Paste Antigravity Pro Orchestrator Prompts

Run these phases one by one in **Google Antigravity Pro (Orchestrator mode)**:

### Phase 1 — Scaffold, Design Tokens & Bilingual RTL Foundation
> Read `ANTIGRAVITY_HANDOFF.md` and `ANTIGRAVITY.md`. Initialize a Next.js App Router project with strict TypeScript, Tailwind CSS, `motion` (Framer Motion), `cmdk`, `zod`, `lucide-react`, and bilingual `/en` + `/ar` routing (`dir="ltr"` / `dir="rtl"` with `Geist`, `IBM Plex Sans Arabic`, and `Geist Mono`). Configure the Precision Dark Editorial color tokens, build the responsive Navbar with a working `EN / عربي` toggle and `Cmd+K` command palette, and verify both `/en` and `/ar` in the browser tool.

### Phase 2 — Hero Section & Lazy-Loaded Three.js Scene
> Build the Hero section using the bilingual copy and UAE On-site/Hybrid & Remote availability badge from `ANTIGRAVITY_HANDOFF.md`. Create `components/three/HeroCanvas.tsx` using `@react-three/fiber` and `@react-three/drei` with a subtle, mouse-reactive dark wireframe/shader geometry, lazy-loaded via `next/dynamic({ ssr: false })`, capped at `dpr={[1, 1.5]}`, paused when off-screen, with a CSS radial mesh fallback for mobile and `prefers-reduced-motion`. Verify 60fps rendering and zero console warnings in the browser tool.

### Phase 3 — Flagship Case Studies & Meno Delivery vs. Pickup Visualizer
> Build the Bento Grid of the 4 flagship case studies (Meno, QRHUB, Head2toes.ae, Majarra) and the `/[locale]/projects/[slug]` detail pages with an animated Framer Motion `layoutId` "Under the Hood" tab switcher (Overview, Architecture, Key Logic, Impact & Stack). Inside the Meno case study, build `MenoOrderFlowDemo.tsx`—an interactive Delivery vs. Pickup state simulator backed by pure TypeScript logic in `src/lib/order-flow.ts` showing mode-dependent validation, delivery fees, and formatted WhatsApp order output in both EN and AR.

### Phase 4 — Experience Timeline, Firebase Spark APIs & Guestbook
> Build the Experience Timeline (Effective, Head2toes.ae, Majarra, PowerLowCode, UCG, Tamyyoz Al-sharq), the Live Visitor Counter & Guestbook widget, and the Contact section. Wire `/api/views`, `/api/guestbook`, and `/api/contact` to Cloud Firestore using `firebase-admin` with Zod schema validation, honeypot spam protection, and in-memory IP rate limiting, plus `firestore.rules`. Ensure graceful fallback UI if Firebase env vars are not yet configured locally.

### Phase 5 — Testing (Vitest + Playwright), Docker & GitHub Actions CI
> Add Vitest unit tests for `src/lib/order-flow.ts` and RTL helpers, Playwright E2E smoke tests verifying `/en` -> `/ar` RTL switching (`dir="rtl"`) and opening the `Cmd+K` palette, a multi-stage production `Dockerfile` (`output: 'standalone'`), and `.github/workflows/ci.yml` running `tsc --noEmit`, ESLint, Vitest, Playwright, and `next build`. Run the full test suite locally and fix any failures before finishing.

### Phase 6 — SEO, OpenGraph Cards & Vercel Launch Check
> Add dynamic OpenGraph metadata (`opengraph-image.tsx`), `sitemap.ts`, `robots.ts`, and a clean `README.md` with a GitHub Actions CI status badge and setup instructions. Run a final browser audit on desktop and mobile across both `/en` and `/ar` so the repository is ready to push to GitHub and import into Vercel.


## Strict Consistency & Anti-Drift Rules (Non-Negotiable)
- **Single Pattern Only**: Never introduce alternative libraries or competing patterns for an already solved concern (no `axios` when using `fetch`, no `styled-components`/CSS modules alongside Tailwind, no mixing `framer-motion` imports with `motion/react`—always import from `motion/react`).
- **No Unapproved Dependencies**: Do not run `npm install` for any new package unless explicitly approved by the user.
- **Strict TypeScript**: `strict: true` in `tsconfig.json`; zero `any`, zero `@ts-ignore`, zero `eslint-disable` shortcuts. Validate all API inputs with `zod`.
- **Styling & RTL Lock**: Use Tailwind CSS + `cn()` (`clsx` + `tailwind-merge`) only. Always use logical directional classes (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`)—never `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*` on directional UI.
- **Component & File Conventions**:
  - Server Components by default; add `'use client'` only at the smallest interactive leaf component.
  - Naming: `PascalCase.tsx` for React components, `kebab-case.ts` for utilities/content/lib files, named exports everywhere (except Next.js `page.tsx`/`layout.tsx`/`route.ts` defaults).
  - Keep all bilingual copy in `src/content/`—never hardcode user-facing English or Arabic strings inside components.
- **Reuse Before Creating**: Before creating any new UI primitive, helper, or animation wrapper, check `src/components/ui/`, `src/components/motion/`, and `src/lib/` and reuse what exists.
- **Automated Gate**: Every change must pass `npx tsc --noEmit` and `npm run lint` with zero warnings before reporting done.