import { describe, expect, it } from 'vitest';
import { resolveGlyphs, splitGraphemes } from '../src/features/cipher/cipher';

describe('scroll cipher', () => {
  it('preserves composed graphemes', () => {
    expect(splitGraphemes('ChatBô 👨‍💻')).toEqual(['C', 'h', 'a', 't', 'B', 'ô', ' ', '👨‍💻']);
  });

  it('is deterministic and resolves at the boundaries', () => {
    const hidden = resolveGlyphs('MERIDIAN', 0, 7);
    expect(resolveGlyphs('MERIDIAN', 0, 7)).toBe(hidden);
    expect(hidden).not.toBe('MERIDIAN');
    expect(resolveGlyphs('MERIDIAN', 1, 7)).toBe('MERIDIAN');
    expect(resolveGlyphs('MERIDIAN', 2, 7)).toBe('MERIDIAN');
  });

  it('returns the same state when progress is revisited', () => {
    expect(resolveGlyphs('INTELIGÊNCIA', 0.47, 2)).toBe(resolveGlyphs('INTELIGÊNCIA', 0.47, 2));
  });
});
