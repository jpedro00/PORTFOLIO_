import { describe, expect, it } from 'vitest';
import { clamp01 } from '../src/features/lambda/lambda';

describe('λ normalization', () => {
  it('clamps below 0', () => expect(clamp01(-1)).toBe(0));
  it('clamps above 1', () => expect(clamp01(2)).toBe(1));
  it('passes valid values through', () => expect(clamp01(0.5)).toBe(0.5));
  it('holds the boundaries', () => {
    expect(clamp01(0)).toBe(0);
    expect(clamp01(1)).toBe(1);
  });
});
