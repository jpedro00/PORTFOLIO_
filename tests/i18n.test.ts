import { describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en';
import { pt } from '../src/i18n/pt';
import { en2 } from '../src/i18n/en-phase2';
import { pt2 } from '../src/i18n/pt-phase2';

/** i18n parity — PT and EN must never drift apart (keys AND array lengths). */
function keysOf(obj: unknown, prefix = ''): string[] {
  if (Array.isArray(obj)) return [`${prefix}[len:${obj.length}]`, ...obj.flatMap((v, i) => keysOf(v, `${prefix}[${i}]`))];
  if (obj && typeof obj === 'object')
    return Object.entries(obj).flatMap(([k, v]) => [`${prefix}.${k}`, ...keysOf(v, `${prefix}.${k}`)]);
  return [];
}

describe('i18n parity', () => {
  it('base dictionaries have identical structure', () => {
    expect(keysOf(pt).sort()).toEqual(keysOf(en).sort());
  });
  it('phase II dictionaries have identical structure', () => {
    expect(keysOf(pt2).sort()).toEqual(keysOf(en2).sort());
  });
  it('no empty strings leak into copy', () => {
    const flat = JSON.stringify([en, pt, en2, pt2]);
    expect(flat.includes('""')).toBe(false);
  });

  it('contains ChatBô facts without the obsolete analytics narrative', () => {
    const copy = JSON.stringify([en, pt, en2, pt2]);
    expect(copy).toContain('ChatBô');
    expect(copy).toContain('HTTP 422');
    expect(copy).toContain('HTTP 400');
    expect(copy).not.toMatch(/lead scoring|revenue forecast|previsão de receita/i);
    expect(copy).not.toMatch(/Permit2|EIP-712|ABI decoding/i);
  });
});
