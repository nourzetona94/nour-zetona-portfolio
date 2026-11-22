# Nour Zetona — Portfolio

[![CI](https://github.com/<YOUR_GITHUB_USERNAME>/nour-zetona-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/<YOUR_GITHUB_USERNAME>/nour-zetona-portfolio/actions/workflows/ci.yml)

Bilingual (`EN` / `عربي` RTL) engineering portfolio for **Nour Zetona**, Senior Frontend & UI Engineer based in Sharjah, UAE. Built with a **Precision Dark Editorial** design system and structured around production case studies, interactive architecture showcases, and free-tier-first server APIs.

---

## Architecture Highlights

- **Next.js 16 App Router & Strict TypeScript**: `strict: true`, Server Components by default with isolated `'use client'` leaves, and `output: "standalone"` for containerized deployment.
- **Native Bilingual EN / Arabic RTL (`/en`, `/ar`)**: Automatic `<html lang dir>` switching, Next.js 16 `proxy.ts` root redirect (`/` → `/en`), logical Tailwind CSS v4 classes (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`), and self-hosted Google Fonts (`Geist`, `IBM Plex Sans Arabic`, `Geist Mono`).
- **Lazy-Loaded Three.js Hero Scene**: `@react-three/fiber` + `@react-three/drei` dynamically loaded (`ssr: false`), capped at `dpr={[1, 1.5]}`, paused via `IntersectionObserver` off-screen, and automatically replaced with a CSS radial mesh + SVG wireframe fallback on mobile (`< 768px`), low-power devices, or `prefers-reduced-motion`.
- **Interactive Meno Order Flow Simulator**: Pure TypeScript checkout state engine (`src/lib/order-flow.ts`) demonstrating branching **Delivery vs. Pickup** validation, zone fees, minimum-order thresholds, and structured EN/AR WhatsApp payload generation inside `/[locale]/projects/meno-renderer`.
- **Server-Only Firebase Spark (Cloud Firestore) APIs**: Rate-limited Next.js Route Handlers (`/api/views`, `/api/guestbook`, `/api/contact`) with `zod` validation, honeypot spam protection, `firestore.rules`, and graceful local demo fallback when Firebase env vars are unset.
- **`Cmd+K` Command Palette**: Keyboard-accessible navigation across sections, case studies, locale switching, and quick actions via `cmdk`.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (automatically redirects to `/en`; switch to `/ar` for Arabic RTL).

---

## Testing & Quality Gates

```bash
# Unit tests (Vitest)
npm run test:unit

# Route type generation, strict TypeScript, and ESLint
npx next typegen && npx tsc --noEmit && npm run lint

# Production build (standalone)
npm run build

# End-to-end smoke tests (Playwright Chromium)
npx playwright install chromium
npm run test:e2e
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
