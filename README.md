# Nour Zetona — Portfolio

[![CI](https://github.com/nourzetona94/nour-zetona-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/nourzetona94/nour-zetona-portfolio/actions/workflows/ci.yml)

Bilingual (`EN` / `عربي` RTL) engineering portfolio for **Nour Zetona**, Senior Frontend & UI Engineer based in Sharjah, UAE. Built with a **Warm Light Editorial + Dark Finale** design system and structured around production case studies, interactive architecture showcases, and free-tier-first server APIs.

---

## Architecture Highlights

- **Next.js 16 App Router, `pnpm` & Strict TypeScript**: `strict: true`, Server Components by default with isolated `'use client'` leaves, and `output: "standalone"` for containerized deployment.
- **Native Bilingual EN / Arabic RTL via `next-intl` (`/en`, `/ar`)**: `next-intl` routing (`src/i18n/*`), Next.js 16 `src/proxy.ts` middleware (`createMiddleware(routing)`), `messages/en.json` & `messages/ar.json`, dynamic `<html lang dir>` switching, logical Tailwind CSS v4 classes (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`), and self-hosted Google Fonts (`Geist`, `IBM Plex Sans Arabic`, `Geist Mono`).
- **Interactive Meno Order Flow Simulator**: Pure TypeScript checkout state engine (`src/lib/order-flow.ts`) demonstrating branching **Delivery vs. Pickup** validation, zone fees, minimum-order thresholds, and structured EN/AR WhatsApp payload generation inside the Meno `ProjectDrawer`.
- **Server-Only Firebase Spark (Cloud Firestore) APIs**: Rate-limited Next.js Route Handlers (`/api/views`, `/api/guestbook`, `/api/contact`) with `zod` validation, honeypot spam protection, `firestore.rules`, and graceful local demo fallback when Firebase env vars are unset.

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

# Production build (standalone)
pnpm build

# End-to-end smoke tests (Playwright Chromium)
pnpm exec playwright install chromium
pnpm test:e2e
```

---

## Firebase Spark Environment Setup

Copy `.env.example` to `.env.local` and supply your Firebase project & service-account credentials if enabling live Cloud Firestore persistence (leaving them empty runs the portfolio cleanly in local demo mode):

```bash
cp .env.example .env.local
```

Deploy [firestore.rules](firestore.rules) to lock direct client writes on `stats/site`, `guestbook/{docId}`, and `contacts/{docId}`.

---

## Docker (Production Standalone)

```bash
docker build -t nour-zetona-portfolio .
docker run --rm -p 3000:3000 nour-zetona-portfolio
```
