/** Motion tokens — the only timing/easing values used across GSAP code. */
export const duration = {
  micro: 0.16,
  fast: 0.24,
  normal: 0.42,
  slow: 0.8,
  cinematic: 1.15,
} as const;

export const ease = {
  standard: 'power3.out',
  reveal: 'expo.out',
  exit: 'power2.in',
  inOut: 'power2.inOut',
} as const;

export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const finePointer = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(pointer: fine)').matches;
