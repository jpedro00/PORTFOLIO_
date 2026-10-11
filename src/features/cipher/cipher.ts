const ORNAMENTS = ['λ', 'Δ', 'Ξ', 'Φ', 'Ω', 'Σ', 'ψ', '◊', '⌁', '⟡'];

export function splitGraphemes(text: string): string[] {
  const Segmenter = (Intl as typeof Intl & { Segmenter?: new (locale?: string, options?: { granularity: 'grapheme' }) => { segment(value: string): Iterable<{ segment: string }> } }).Segmenter;
  if (Segmenter) {
    return [...new Segmenter(undefined, { granularity: 'grapheme' }).segment(text)].map(({ segment }) => segment);
  }
  return Array.from(text);
}

function hash(index: number, seed: number) {
  const value = Math.sin((index + 1) * 12.9898 + seed * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

export function resolveGlyphs(text: string, progress: number, seed = 0): string {
  const p = Math.max(0, Math.min(1, progress));
  return splitGraphemes(text)
    .map((char, index) => {
      if (/\s/u.test(char)) return char;
      const threshold = 0.08 + hash(index, seed) * 0.84;
      return p >= threshold ? char : ORNAMENTS[Math.floor(hash(index, seed + 11) * ORNAMENTS.length)];
    })
    .join('');
}
