# MERIDIAN Spatial Design

## Authority

This is the in-repository implementation brief distilled from the user-approved `Prompt_Portfolio_MERIDIAN_Claude_Codex.pdf` and `Analise_Portfolio_MERIDIAN (1).md`. The PDF explicitly approves implementation without another design checkpoint. The user's latest message additionally authorizes a separate branch, commits, and push.

## Outcome

Evolve the existing React + TypeScript + Vite portfolio into an expressive spatial MERIDIAN experience while preserving its eight chapters, four case routes, PT/EN navigation, theme, Atlas, Blueprint, Source Lens, and session memory.

## Product truth

- Present João Pedro Ferreira Matos as Tech Lead & AI Engineer at TironiTech, based in Ourinhos, SP, Brazil.
- Represent the two-role timeline without inventing the 2026 promotion month.
- Present NITRUS publicly as ChatBô while preserving the `nitrus` slug and route.
- Use only confirmed project facts and URLs. Remove unsupported analytics/forecasting from ChatBô and unsupported ABI/EIP-712/Permit2/TypeScript claims from SignGuard.
- Add Clube da Rifa and AgroGestor to the archive.

## Experience

- Keep name, role, CTA, navigation, case summaries, and contact content accessible in the DOM without depending on WebGL.
- Add one shared, lazy-loaded React Three Fiber scene with a procedural bronze/cobalt MERIDIAN artifact. Lambda, pointer, section progress, theme, and project state reshape materials, camera, plates, filaments, lens, and board motifs.
- Provide a coherent static fallback for reduced motion, touch-constrained devices, unsupported WebGL, context loss, or scene failure.
- Add deterministic, grapheme-aware, scroll-reversible ornamental typography to selected short headings. The semantic final text remains copyable and screen-reader-visible.
- Fix the custom cursor so its center is exact, only the ring eases, the native cursor is hidden only while the replacement is active, and focus/touch/media-query transitions restore a usable native cursor.
- Directly fix affected accessibility: interactive controls cannot live under `aria-hidden`, lab tabs support keyboard selection, and Atlas restores/traps focus appropriately.

## Engineering constraints

- React 19 uses `@react-three/fiber` 9; use Three.js and Drei only where they add concrete value.
- Prefer one scene, shared geometries/materials, bounded DPR, adaptive quality, and no network-fetched assets.
- Keep existing lambda scheduling; do not claim a single RAF across GSAP and R3F.
- Do not block initial content on 3D and do not hijack native scrolling.
- Tests, lint, typecheck, and build must pass; verify desktop/mobile, PT/EN, dark/light, keyboard, reduced motion, and direct routes in a browser.

