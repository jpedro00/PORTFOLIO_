# MERIDIAN verification - 2026-10-11

## Automated baseline

- Before implementation: 13 tests in 4 files passed; lint, typecheck and build passed.
- After implementation: 23 tests in 7 files passed; lint, typecheck and build passed.
- Production build: main application 348.07 kB / 110.05 kB gzip; lazy MERIDIAN scene 920.15 kB / 244.89 kB gzip; CSS 78.94 kB / 25.04 kB gzip.

## Browser evidence

- Chrome headless captures were generated at 1440x900 and 390x844 in `docs/screenshots/`.
- The captures verify that the responsive intro composition remains contained at both viewport sizes.
- The native computer-use runtime was unavailable in this environment, and Chrome remote debugging did not start. Therefore interactive inspection after dismissing the intro, pointer-coordinate measurement, theme/language toggles, keyboard traversal, reverse scroll, and forced WebGL context loss remain manual-review items.

## Progressive enhancement

- Semantic page content mounts independently of the lazy 3D chunk.
- The scene has a React Three Fiber fallback and a local static fallback for reduced motion/context loss.
- No remote model or runtime asset is required.
- The 3D chunk is intentionally isolated from initial semantic content, but its raw size exceeds Vite's 500 kB warning threshold. It remains about 245 kB gzip and is the main optimization opportunity.

## Manual review checklist

- Dismiss intro, confirm name/role/CTA are immediately legible over the artifact.
- Scroll down and back up through Manifesto; confirm identical scroll positions produce identical glyph states in PT and EN.
- Confirm cursor dot center matches the pointer and the native cursor restores on blur, window exit, touch/reduced-motion changes, and editable controls.
- Open all four direct routes, Atlas, Blueprint and Source Lens; test focus return and SignGuard tab arrows/Home/End.
- Toggle dark/light and inspect 1440x900 and 390x844 for clipping and contrast.
- Force WebGL failure/context loss and confirm the static MERIDIAN fallback appears without blocking navigation.
