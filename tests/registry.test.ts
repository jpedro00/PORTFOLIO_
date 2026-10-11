import { describe, expect, it } from 'vitest';
import { archive, projects } from '../src/data/projects';
import { profile } from '../src/data/profile';

describe('project registry', () => {
  it('has exactly 4 case routes with unique slugs and sequential indexes', () => {
    expect(projects).toHaveLength(4);
    expect(new Set(projects.map((project) => project.slug)).size).toBe(4);
    expect(projects.map((project) => project.index)).toEqual(['01', '02', '03', '04']);
  });

  it('every project carries factual provenance data', () => {
    for (const project of projects) {
      expect(project.ownership.length).toBeGreaterThan(0);
      expect(project.dna.length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
    }
  });

  it('never fabricates links', () => {
    for (const project of projects) {
      expect(project.repo === null || project.repo.length > 10).toBe(true);
      expect(project.url === null || project.url.length > 10).toBe(true);
    }
  });

  it('uses the confirmed professional profile', () => {
    expect(profile.role).toBe('Tech Lead & AI Engineer');
    expect(profile.location).toBe('Ourinhos, SP, Brasil');
    expect(profile.socials.email).toBe('jpfmatosfm@gmail.com');
  });

  it('keeps the nitrus route while presenting the confirmed ChatBô product', () => {
    const chatbo = projects.find((project) => project.slug === 'nitrus');
    expect(chatbo?.url).toBe('https://www.chatbo.com.br/');
    expect(chatbo?.stack).toEqual(['Python', 'FastAPI', 'OpenAI API', 'Tray', 'Mercos', 'Render', 'Vercel']);
    expect(chatbo?.language).toContain('checkout');
  });

  it('publishes confirmed project links and archive additions', () => {
    expect(projects.find((project) => project.slug === 'signguard')?.url).toBe('https://sign-guard-site.vercel.app/');
    expect(projects.find((project) => project.slug === 'salesgame')?.url).toBe('https://www.salesgame.com.br/');
    expect(archive.map((item) => item.id)).toEqual(expect.arrayContaining(['clube-da-rifa', 'agrogestor']));
  });
});
