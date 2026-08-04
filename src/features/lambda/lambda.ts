/**
 * MERIDIAN λ — the one variable the whole site subscribes to.
 * 0 = ENGINEERING (bronze) · 1 = INTELLIGENCE (cobalt)
 *
 * input (pointer / slider) → target → smoothed current → CSS vars + subscribers
 * A single requestAnimationFrame loop drives λ, derived colors,
 * variable-font weights and every frame subscriber (custom cursor).
 */

type FrameSub = (lambda: number, now: number) => void;

const BRONZE = [169, 142, 95] as const;
const COBALT = [74, 99, 216] as const;

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const state = {
  target: 0.5,
  current: 0.5,
  running: false,
  lastInput: performance.now(),
  // pointer velocity (normalized 0–1, smoothed) — same loop, no extra RAF
  px: 0,
  vel: 0,
  velTarget: 0,
};

const subs = new Set<FrameSub>();
let raf = 0;
let last = performance.now();

function write(l: number) {
  const root = document.documentElement.style;
  root.setProperty('--lambda', l.toFixed(4));
  const r = Math.round(lerp(BRONZE[0], COBALT[0], l));
  const g = Math.round(lerp(BRONZE[1], COBALT[1], l));
  const b = Math.round(lerp(BRONZE[2], COBALT[2], l));
  root.setProperty('--accent', `rgb(${r} ${g} ${b})`);
  root.setProperty('--wght-eng', String(Math.round(lerp(840, 440, l))));
  root.setProperty('--wght-int', String(Math.round(lerp(440, 840, l))));
}

function writeVel(v: number) {
  document.documentElement.style.setProperty('--vel', v.toFixed(3));
}

function frame(now: number) {
  const dt = Math.min(48, now - last);
  last = now;
  const steps = dt / 16.67;

  // idle drift — the system breathes back toward equilibrium
  if (now - state.lastInput > 6000) {
    state.target = lerp(state.target, 0.5, 0.006 * steps);
  }

  const k = 1 - Math.pow(1 - 0.075, steps);
  state.current = clamp01(lerp(state.current, state.target, k));
  write(state.current);

  // velocity decays toward 0; spikes on fast pointer movement
  state.velTarget = Math.max(0, state.velTarget - 0.05 * steps);
  state.vel = lerp(state.vel, state.velTarget, 1 - Math.pow(1 - 0.12, steps));
  writeVel(state.vel);
  subs.forEach((s) => s(state.current, now));
  raf = requestAnimationFrame(frame);
}

export function setLambdaTarget(v: number) {
  if (Number.isFinite(v)) {
    state.target = clamp01(v);
    state.lastInput = performance.now();
  }
}

export function getLambda() {
  return state.current;
}

/** Subscribe to the global frame loop (used by the cursor — no extra RAFs). */
export function onFrame(sub: FrameSub) {
  subs.add(sub);
  return () => subs.delete(sub);
}

function onPointer(e: PointerEvent) {
  if (e.pointerType === 'mouse') {
    setLambdaTarget(e.clientX / window.innerWidth);
    const dx = Math.abs(e.clientX - state.px) / window.innerWidth;
    state.px = e.clientX;
    state.velTarget = clamp01(Math.max(state.velTarget, dx * 14));
  }
}

function onVisibility() {
  if (document.hidden) {
    cancelAnimationFrame(raf);
    state.running = false;
  } else if (!state.running) {
    state.running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
}

export function startLambda() {
  if (state.running) return;
  state.running = true;
  write(state.current);
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  last = performance.now();
  raf = requestAnimationFrame(frame);
}
