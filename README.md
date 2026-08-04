# João Pedro — Portfolio (MERIDIAN)

Personal portfolio of **João Pedro Ferreira Matos** — Full Stack Developer & AI Engineer.
The site lives between two poles — `ENGINEERING ← λ → INTELLIGENCE` — and every visual
system (color, weight, light, geometry) interpolates along that axis.

Custom portfolio experience designed and engineered around the MERIDIAN interaction
system — no prebuilt portfolio theme or page-builder composition. Phase II adds a
proof-of-work layer: the site can expose its own construction.

## Stack

- React 19 + TypeScript + Vite
- GSAP (+ ScrollTrigger) for the intro, route transitions and scroll choreography
- React Router (SPA, `vercel.json` rewrite fallback included)
- Modern CSS: custom properties, `color-mix`, `clamp`, container-safe layout, variable fonts
- Fonts (self-hosted via Fontsource): Archivo Variable, Inter Variable, JetBrains Mono

## Run

```bash
npm install
npm run dev        # generates build meta, starts local dev
npm run build      # build meta + typecheck + production build → dist/
npm run preview    # serve the production build
npm run test       # vitest: i18n parity, registry, λ clamp, build meta
npm run lint       # eslint (typescript-eslint + react-hooks)
```

## Architecture

```
src/
├── app/            App shell, routes
├── components/     Header, Footer, Cursor, Seal, Constellation, visuals/
├── sections/       Hero, Manifesto, Systems, Meridian, Chronos, About, Contact
├── features/
│   ├── lambda/     λ core: one RAF loop → CSS vars (+ pointer velocity) + subscribers
│   ├── theme/      light/dark store (localStorage, prefers-color-scheme)
│   ├── transition/ Stelae: intro + route transitions (vertical gate on mobile,
│   │               seam tinted by the destination chamber)
│   ├── blueprint/  Blueprint mode — how it was DESIGNED (G / footer control)
│   ├── lens/       Source Lens — how it was BUILT: real file paths per section (S)
│   └── atlas/      Atlas — lazy overlay: system map, build fingerprint, session memory
├── pages/          Home, CasePage shell + caseBodies (one editorial structure per case)
├── components/case/ CasePrimitives (OwnershipMap, IncidentTrace, DecisionLedger…) + CaseLabs
├── data/           profile.ts, projects.ts (ownership/dna/links), sourceMap.ts; null = unconfirmed
├── generated/      buildMeta.ts — REAL metrics emitted by scripts/generate-build-meta.mjs
├── i18n/           en.ts (default), pt.ts, provider (persisted, <html lang> synced)
├── hooks/          useReveal, useIdle
├── lib/            motion tokens, chapter store
└── styles/         tokens.css, base.css, layout.css, home.css, case.css
```

## The λ system

`src/features/lambda/lambda.ts` runs the site's **only** `requestAnimationFrame` loop:

```
pointer / slider → target → smoothed current (frame-rate independent lerp, clamped 0–1)
                → CSS vars: --lambda, --accent (bronze↔cobalt), --wght-eng, --wght-int
                → frame subscribers (custom cursor)
```

Consumers are pure CSS (`calc(var(--lambda) …)`, `font-variation-settings`), so React
never re-renders on `mousemove`. After ~6 s without input, λ drifts back to 0.5; the
loop pauses when the tab is hidden.

## Motion

- Tokens in `src/lib/motion.ts` + `tokens.css` (micro/fast/normal/slow/cinematic).
- Intro plays once per session (`sessionStorage jp:intro-seen`); revisits get the short
  version; a pre-paint class prevents any content flash. Skippable (click / Enter / Esc).
- Route changes reuse the stelae: close → navigate + scroll reset → open.
- `prefers-reduced-motion`: crossfade intro, opacity-only reveals, ambient animations off —
  full content preserved.

## Accessibility

Skip link, landmark semantics, keyboard-reachable navigation and λ slider,
`:focus-visible` styling, custom cursor only on fine pointers, reduced-motion narrative,
ARIA labels on icon controls, contrast-checked palettes in both themes.

## Proof of work (Phase II)

- **Provenance (chapter 04)** — the λ engine explained with a real code excerpt,
  a build fingerprint measured from the project itself, the working method
  (READ THE SYSTEM → … → SHIP) and an interactive full-stack path.
- **Source Lens (S)** — an editorial x-ray: each section reveals the files that build it.
- **Atlas** — module map + generated build metrics + session memory (systems traced).
- **Cases** — four distinct editorial structures sharing primitives: ownership maps with
  qualitative states (never percentages), incident rooms (symptom → trace → cause →
  decision → fix → validation), decision ledgers with rejected alternatives, and
  deterministic State Labs that make the real business rules tangible.
- **System memory** — sessionStorage only; traced systems surface in the home, the
  footer counter and the Atlas.

## Data policy

All personal/project data is centralized in `src/data/`. Unconfirmed facts are `null`
and the UI omits them (no placeholders): currently the exact LinkedIn URL and a public
contact e-mail. Metrics in case studies are limited to facts from real work.
