# CoinSiglieri Landing Page — PRD

## Original Problem Statement
Build a dark, premium crypto intelligence landing page for **CoinSiglieri** as a UI-only mockup (no backend). Brand rules: `CoinSiglieri` (brand), `C0insiglieri` (cyan #18b4d4 on the "0"), `Ax0n` (amber #D4A853 on the "0"). Tagline: `ALL SIGNAL. 0 GUESS.`

## Architecture
- React 19 + CRA (craco)
- Pure CSS animations (no framer-motion / three.js)
- IntersectionObserver for reveal + counter triggers
- Locked palette via CSS variables in `index.css`
- Component tree under `/app/frontend/src/components/landing/`
- Backend untouched

## User Personas
- EU crypto-exchange CMOs / BD leads (primary)
- AI agent / protocol builders (Ax0n waitlist secondary)
- Crypto traders evaluating EU-licensed venues

## Core Requirements (static)
- All borders 0.5px, all border-radius 3px (only 3px solid left-border exception: Featured Bybit + PREPARE verdict)
- Geist + Geist Mono CDN
- Score color thresholds: 85+ emerald · 75–84 cyan · 65–74 lime · <65 muted
- Clearbit logos with onError fallback divs
- Animations: gradient mesh, dot grid, 18 particles, marquee, score-bar fill on mount, section reveal on scroll, nav frosted-blur >60px

## What's been implemented (2025-12)
- Nav (sticky, scroll-blur)
- Hero (animated mesh + dot grid + particles + cyan "0 Guess.")
- Live Stats Ticker (infinite marquee)
- Product Cards (C0insiglieri cyan + Ax0n amber)
- Exchange Directory (Featured Bybit + Binance/Kraken/OKX rows with animated score bars)
- Score Methodology (5 weighted cards + Signal Layer)
- Intelligence Terminal (PREPARE verdict + 3 live signal rows)
- Advertise CTA (3 placement chips + 2 CTAs)
- Footer (3 columns + © 2026 + tagline)

## Testing
Iteration 1: 100% frontend pass. Zero bugs. All 9 sections verified. Two spec-allowed 3px left-borders verified. Nav frost-on-scroll verified via computed style. Logo fallbacks rendered (Clearbit DNS not resolvable in preview, fallback divs correctly render initials).

## Prioritized Backlog
- **P1** — Wire Advertise CTAs to mailto / Telegram deep-link (currently inert)
- **P1** — Real exchange data feed (replace hardcoded scores)
- **P2** — Dashboard route behind "Open Intelligence →" / "Access Dashboard →"
- **P2** — Ax0n waitlist capture form
- **P3** — Media-kit PDF download
- **P3** — Stats-counter count-up animation on stats-ticker numbers (currently marquee only)

## Next Tasks
1. Confirm copy with brand owner
2. Decide if Advertise wants form or external link
3. Plan data source for live exchange scoring (Phase 2 = backend)
