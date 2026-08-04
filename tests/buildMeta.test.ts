import { describe, expect, it } from 'vitest';
import { buildMeta } from '../src/generated/buildMeta';

describe('build fingerprint (generated, never hardcoded)', () => {
  it('reflects a real project', () => {
    expect(buildMeta.sourceFiles).toBeGreaterThan(10);
    expect(buildMeta.tsxComponents).toBeGreaterThan(5);
    expect(buildMeta.linesOfSource).toBeGreaterThan(1000);
  });
  it('agrees with the registry and i18n', () => {
    expect(buildMeta.caseRoutes).toBe(4);
    expect(buildMeta.languages).toBe(2);
  });
  it('commit is a short hash or null — never invented', () => {
    expect(buildMeta.commit === null || /^[0-9a-f]{7,12}$/.test(buildMeta.commit)).toBe(true);
  });
});
