# Project Rules: Nour Zetona Portfolio

## Stack & Free-Tier Guardrails
- Package Manager: `pnpm` exclusively (`packageManager` pinned in `package.json`; never commit `package-lock.json` or run `npm install`)
- Framework: Next.js (App Router) + Strict TypeScript + Tailwind CSS
- Internationalization: `next-intl` (`src/i18n/routing.ts`, `src/i18n/request.ts`, `src/i18n/navigation.ts`, `src/proxy.ts` via `createMiddleware(routing)`, `messages/en.json` & `messages/ar.json`, `NextIntlClientProvider` + `setRequestLocale`)
- Scroll & Choreography: GSAP + ScrollTrigger + Lenis (`SmoothScrollProvider`) + Framer Motion (`motion/react`) wrapped in `<MotionConfig reducedMotion="user">`
- Hosting: Vercel Hobby (free tier: 100 GB Fast Data Transfer/month, static assets in `public/`, server logic in Next.js Route Handlers)
- Database: Firebase Spark (Cloud Firestore ONLY — do NOT use Firebase Cloud Functions or Firebase Cloud Storage buckets, as both require the paid Blaze plan)

## Visual System — Warm Light Editorial + Dark Finale
- Light Canvas: `#F5F5F2`
- Warm Stone Surface: `#EAEAE6`
- Hairline Border: `rgba(14, 14, 16, 0.12)` (Dark Finale hairline: `rgba(250, 250, 250, 0.14)`)
- Primary Ink: `#0E0E10`
- Muted Ink: `#52525B`
- Dark Finale Canvas: `#111114`
- Dark Surface: `#18181C`
- Dark Text: `#FAFAFA` / Dark Muted: `#A1A1AA`
- Cobalt Accent: `#2563EB`
- Live Availability Dot: `#10B981`
- Fonts: `Geist` (EN UI & display), `IBM Plex Sans Arabic` (AR UI & display), `Geist Mono` (code, timestamps, metrics)

## Mandatory Engineering Standards
1. **Bilingual EN / Arabic RTL via `next-intl` (`/en`, `/ar`)**:
   - Route and switch locales through `next-intl` (`src/i18n/routing.ts`, `src/i18n/navigation.ts`, `src/proxy.ts`, `setRequestLocale`, `NextIntlClientProvider`).
   - Set `<html lang="en" dir="ltr">` or `<html lang="ar" dir="rtl">` dynamically.
   - Use Tailwind CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`, `start-*`, `end-*`) everywhere—never hardcode `ml-*`/`mr-*` or `text-left`/`text-right` on directional layouts.
   - Mirror directional arrows and horizontal Framer Motion / GSAP offsets in RTL.
2. **Motion & Performance Budget**:
   - Disable Lenis smooth scroll and GSAP scrub/parallax animations automatically when `prefers-reduced-motion: reduce` is active.
   - Clean up all `ScrollTrigger` instances and GSAP contexts cleanly on unmount and locale switch.
   - Target Lighthouse 95+ Performance, 95+ Accessibility, 100 SEO.
3. **Confidentiality**:
   - Never fabricate live client restaurant URLs or link private company GitHub repositories.
   - Showcase Meno & QRHUB using sanitized architecture diagrams and interactive UI state visualizers.
4. **Testing, CI/CD & Docker**:
   - Include Vitest unit tests, Playwright E2E smoke tests (testing EN/AR switch, Project Drawer, and Meno Delivery vs. Pickup simulator), `.github/workflows/ci.yml`, and a multi-stage production `Dockerfile` powered by `pnpm`.
5. **Browser Verification**:
   - After every milestone, use Antigravity's browser tool to inspect both `/en` and `/ar` on desktop (1440px) and mobile (390px) with zero console errors.

## Strict Consistency & Anti-Drift Rules (Non-Negotiable)
- **Single Pattern Only**: Never introduce alternative libraries or competing patterns for an already solved concern (no `axios` when using `fetch`, no `styled-components`/CSS modules alongside Tailwind, no mixing `framer-motion` imports with `motion/react`—always import from `motion/react`).
- **No Unapproved Dependencies**: Do not run `pnpm add` / `pnpm install` for any new package unless explicitly approved by the user.
- **Strict TypeScript**: `strict: true` in `tsconfig.json`; zero `any`, zero `@ts-ignore`, zero `eslint-disable` shortcuts. Validate all API inputs with `zod`.
- **Styling & RTL Lock**: Use Tailwind CSS + `cn()` (`clsx` + `tailwind-merge`) only. Always use logical directional classes (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`)—never `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*` on directional UI.
- **Component & File Conventions**:
  - Server Components by default; add `'use client'` only at the smallest interactive leaf component.
  - Naming: `PascalCase.tsx` for React components, `kebab-case.ts` for utilities/content/lib files, named exports everywhere (except Next.js `page.tsx`/`layout.tsx`/`route.ts` defaults).
  - Keep all UI strings in `messages/en.json` and `messages/ar.json` via `next-intl` and structured bilingual arrays in `src/content/`—never hardcode user-facing English or Arabic strings inside components.
- **Reuse Before Creating**: Before creating any new UI primitive, helper, or animation wrapper, check `src/components/ui/`, `src/components/motion/`, and `src/lib/` and reuse what exists.
- **Automated Gate**: Every change must pass `pnpm exec tsc --noEmit` and `pnpm lint` with zero warnings before reporting done.
