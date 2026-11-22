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
