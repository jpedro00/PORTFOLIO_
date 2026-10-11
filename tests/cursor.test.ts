import { describe, expect, it } from 'vitest';
import { shouldUseCustomCursor } from '../src/features/cursor/cursorPolicy';

describe('custom cursor policy', () => {
  it('requires a focused fine mouse pointer without reduced motion', () => {
    expect(shouldUseCustomCursor({ fine: true, hover: true, reducedMotion: false, focused: true, pointerType: 'mouse' })).toBe(true);
    expect(shouldUseCustomCursor({ fine: false, hover: true, reducedMotion: false, focused: true, pointerType: 'mouse' })).toBe(false);
    expect(shouldUseCustomCursor({ fine: true, hover: true, reducedMotion: true, focused: true, pointerType: 'mouse' })).toBe(false);
    expect(shouldUseCustomCursor({ fine: true, hover: true, reducedMotion: false, focused: false, pointerType: 'mouse' })).toBe(false);
    expect(shouldUseCustomCursor({ fine: true, hover: true, reducedMotion: false, focused: true, pointerType: 'touch' })).toBe(false);
  });
});
