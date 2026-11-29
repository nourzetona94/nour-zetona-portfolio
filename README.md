# Nour Zetona — Portfolio

[![CI](https://github.com/nourzetona94/nour-zetona-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/nourzetona94/nour-zetona-portfolio/actions/workflows/ci.yml)

Bilingual (`EN` / `عربي` RTL) engineering portfolio for **Nour Zetona**, Senior Frontend & UI Engineer based in Sharjah, UAE. Built with a **Warm Light Editorial + Obsidian Featured Work + Dark Finale** design system, interactive project drawers, and free-tier-first Vercel & Firebase Spark APIs.

---

## Architecture Highlights

- **Next.js 16 App Router, `pnpm` & Strict TypeScript**: `strict: true`, Server Components by default with isolated `'use client'` leaves, AVIF/WebP image optimization, and Vercel deployment.
- **Native Bilingual EN / Arabic RTL via `next-intl` (`/en`, `/ar`)**: `next-intl` routing (`src/i18n/*`), Next.js 16 `src/proxy.ts` middleware (`createMiddleware(routing)`), `messages/en.json` & `messages/ar.json`, dynamic `<html lang dir>` switching, logical Tailwind CSS v4 classes (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`), and self-hosted Google Fonts (`Geist`, `IBM Plex Sans Arabic`, `Geist Mono`).
- **Editorial Motion & Interactive Drawers**: GSAP + ScrollTrigger + Lenis smooth scroll + Framer Motion (`motion/react`), surface-aware custom cursor, 5 production projects (`Meno`, `QRHUB`, `IGOP`, `Fahhad Group`, `Head2toes.ae`) inside `ProjectDrawer`, and a direct message `ConnectDrawer`.
- **Server-Only Firebase Spark (Cloud Firestore) + Resend APIs**: Rate-limited Next.js Route Handlers (`/api/views` with `Cache-Control: no-store`, `/api/contact` with `zod` validation, honeypot spam protection, optional Resend email notifications via `RESEND_API_KEY`, `firestore.rules`, and graceful local demo fallback when Firebase env vars are unset).

---

## Local Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) (automatically redirects to `/en`; switch to `/ar` for Arabic RTL).

---

## Testing & Quality Gates

```bash
# Unit tests (Vitest)
pnpm test:unit

# Route type generation, strict TypeScript, and ESLint
pnpm exec next typegen && pnpm exec tsc --noEmit && pnpm lint

# Production build
pnpm build

# End-to-end smoke tests (Playwright Chromium)
pnpm exec playwright install chromium
pnpm test:e2e
```

---

## Environment Setup (Vercel & Firebase Spark)

Copy `.env.example` to `.env.local` and supply your Firebase project & service-account credentials if enabling live Cloud Firestore persistence (leaving them empty runs the portfolio cleanly in local demo mode). Optionally set `RESEND_API_KEY` to forward contact form submissions to email:

```bash
cp .env.example .env.local
```

Deploy [firestore.rules](firestore.rules) to lock direct client writes on `stats/site` and `contacts/{docId}`.

---

## License & Copyright

© 2026 Nour Zetona. All Rights Reserved. This repository is made public strictly for code review and portfolio inspection—copying, redistributing, or deploying this codebase without written permission is not permitted.
