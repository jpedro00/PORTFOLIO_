# MERIDIAN Spatial Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver the approved MERIDIAN spatial portfolio with accurate professional content, deterministic typography, a precise cursor, and a resilient procedural 3D system.

**Architecture:** Keep the existing content and route architecture, add pure tested utilities for deterministic text/cursor/scene state, and mount one lazy R3F scene behind semantic sections. CSS and small integration components provide static fallbacks and preserve progressive enhancement.

**Tech Stack:** React 19, TypeScript 5.9, Vite 8, GSAP 3, Three.js, React Three Fiber 9, Drei, Vitest.

**Spec:** `docs/superpowers/specs/2026-10-11-meridian-spatial-design.md`

## Global Constraints

- Preserve eight chapters, four existing case routes, PT/EN, themes, Atlas, Blueprint, Source Lens, and session memory.
- Preserve factual accuracy and `nitrus` compatibility; no unsupported claims or invented metrics.
- Semantic content must work without WebGL and under reduced motion.
- Use one lazy scene, local procedural assets, bounded/adaptive DPR, and native scrolling.
- Preserve unrelated user changes and do not include logs, `node_modules`, or `dist`.

## Review Focus

- WebGL creation/context failure leaves all content and navigation usable; covered in Task 4 fallback tests.
- A language switch at partial scroll produces deterministic grapheme output; covered in Task 2 utility tests.
- Pointer capability/focus changes cannot leave the native cursor hidden; covered in Task 3 policy tests.
- Direct case URLs and old `nitrus` slug remain valid; covered in Task 1 registry tests and final browser checks.
- Keyboard focus returns after Atlas closes and lab tabs use arrow keys; covered in Task 5 tests/browser checks.

---

### Task 1: Professional content and project truth

**Files:**
- Modify: `src/data/profile.ts`, `src/data/projects.ts`, `src/i18n/en.ts`, `src/i18n/pt.ts`, `src/i18n/en-phase2.ts`, `src/i18n/pt-phase2.ts`, `src/pages/caseBodies.tsx`, `src/components/case/CaseLabs.tsx`, `src/components/visuals/ChamberVisuals.tsx`, `src/sections/Hero.tsx`, `src/pages/Home.tsx`, `index.html`
- Test: `tests/registry.test.ts`, `tests/i18n.test.ts`

**Interfaces:**
- Produces: confirmed `profile`, project registry links/stacks, ChatBô copy under slug `nitrus`, archive entries, and bilingual labels used by later visual tasks.

- [ ] Write failing assertions for confirmed profile facts, links, archive IDs, ChatBô naming/stack, and absence of obsolete claims.
- [ ] Run focused tests and confirm failures identify stale content.
- [ ] Update data and bilingual copy across every rendered layer, including lab/visual/case metadata.
- [ ] Run focused and full tests; confirm all pass.
- [ ] Commit the content slice.

### Task 2: Scroll-reversible typography

**Files:**
- Create: `src/features/cipher/cipher.ts`, `src/features/cipher/CipherText.tsx`, `src/styles/cipher.css`, `tests/cipher.test.ts`
- Modify: `src/sections/Manifesto.tsx`, selected section headings, `src/app/App.tsx`

**Interfaces:**
- Consumes: bilingual strings from Task 1.
- Produces: `splitGraphemes(text)`, `resolveGlyphs(text, progress, seed)`, and accessible `CipherText`.

- [ ] Write failing tests for clamp boundaries, deterministic output, grapheme preservation, and reverse symmetry.
- [ ] Run focused tests and verify RED.
- [ ] Implement pure utilities and the semantic/decorative ScrollTrigger component with cleanup and refresh.
- [ ] Integrate only short headings/manifesto lines; reduced motion renders resolved text.
- [ ] Run focused/full tests, lint, and typecheck; commit.

### Task 3: Precise adaptive cursor

**Files:**
- Create: `src/features/cursor/cursorPolicy.ts`, `tests/cursor.test.ts`
- Modify: `src/components/Cursor.tsx`, `src/styles/base.css`, `src/styles/layout.css`, `src/styles/tokens.css`

**Interfaces:**
- Produces: exact dot coordinates and `shouldUseCustomCursor(capabilities)` policy consumed by the cursor component.

- [ ] Write failing policy/coordinate tests covering fine pointer, touch, reduced motion, blur, and editable targets.
- [ ] Run focused tests and verify RED.
- [ ] Refactor cursor: exact center dot, frame-rate-aware ring easing, dynamic media listeners, visibility/focus cleanup, safe native cursor classes, top overlay layer.
- [ ] Run focused/full tests, lint, and typecheck; commit.

### Task 4: MERIDIAN spatial scene

**Files:**
- Create: `src/features/meridian3d/MeridianScene.tsx`, `src/features/meridian3d/MeridianArtifact.tsx`, `src/features/meridian3d/sceneState.ts`, `src/features/meridian3d/SceneFallback.tsx`, `src/styles/meridian3d.css`, `tests/sceneState.test.ts`
- Modify: `src/sections/Hero.tsx`, `src/sections/Systems.tsx`, `src/features/lambda/lambda.ts`, `src/app/App.tsx`, `package.json`, `package-lock.json`

**Interfaces:**
- Consumes: lambda frame callbacks, section/project identifiers, theme tokens.
- Produces: pure `deriveSceneState(input)` plus lazy scene/fallback mounted independently of semantic content.

- [ ] Install compatible Three.js/R3F 9/Drei dependencies and update lockfile.
- [ ] Write failing scene-state tests for lambda poles, four project motifs, bounded pointer/scroll values, reduced-motion/fallback state.
- [ ] Run focused tests and verify RED.
- [ ] Implement procedural shared artifact, materials/lights/camera, section transitions, adaptive DPR, pause/visibility/context fallback, and CSS fallback.
- [ ] Integrate scene behind Hero/Systems without blocking content or pointer events.
- [ ] Run focused/full tests, lint, typecheck, and build; commit.

### Task 5: Accessibility and spatial polish

**Files:**
- Modify: `src/features/atlas/Atlas.tsx`, `src/components/case/CaseLabs.tsx`, `src/components/visuals/ChamberVisuals.tsx`, `src/sections/Provenance.tsx`, relevant CSS
- Test: add focused utility/component-contract tests where extractable.

**Interfaces:**
- Consumes: final content, cipher, cursor, and scene layers.
- Produces: keyboard-complete tabs, focus-safe Atlas, noninteractive hidden visuals, responsive/polished chapter composition.

- [ ] Add failing tests for extracted tab navigation/focus helpers and hidden-control contracts.
- [ ] Implement arrow/Home/End tabs, Atlas focus trap/restore, and remove interactive descendants from hidden visual regions.
- [ ] Refine desktop/mobile spatial composition, provenance loop, contrast, clipping, and fallbacks.
- [ ] Run full automated verification and commit.

### Task 6: End-to-end visual verification and documentation

**Files:**
- Create: `docs/meridian-verification.md`
- Modify: any file required by defects found during verification.

**Interfaces:**
- Consumes: complete application.
- Produces: verified desktop/mobile states and an evidence log distinguishing measured results from targets.

- [ ] Start the dev server and inspect home plus four direct routes at 1440x900 and 390x844.
- [ ] Exercise PT/EN, light/dark, keyboard, reverse scroll, reduced motion, cursor focus/exit, and WebGL fallback; capture screenshots.
- [ ] For each defect, write/extend a failing test where behavior is testable, then fix and rerun.
- [ ] Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`; record exact outcomes and bundle sizes.
- [ ] Commit verification documentation and fixes.
