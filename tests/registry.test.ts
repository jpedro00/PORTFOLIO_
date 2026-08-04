import { describe, expect, it } from 'vitest';
import { projects } from '../src/data/projects';

describe('project registry', () => {
  it('has exactly 4 case routes with unique slugs and sequential indexes', () => {
    expect(projects).toHaveLength(4);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(4);
    expect(projects.map((p) => p.index)).toEqual(['01', '02', '03', '04']);
  });
  it('every project carries factual provenance data', () => {
    for (const p of projects) {
      expect(p.ownership.length).toBeGreaterThan(0);
      expect(p.dna.length).toBeGreaterThan(0);
      expect(p.stack.length).toBeGreaterThan(0);
    }
  });
  it('never fabricates links — null or string, no empty strings', () => {
    for (const p of projects) {
      expect(p.repo === null || p.repo.length > 10).toBe(true);
      expect(p.url === null || p.url.length > 10).toBe(true);
    }
  });
});
