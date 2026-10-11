import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

describe('progressive enhancement source contracts', () => {
  it('keeps the exact cursor dot visible while active', () => {
    expect(read('src/styles/layout.css')).toContain('html.has-cursor .cursor-dot');
  });

  it('does not override the fixed header from the scene stylesheet', () => {
    expect(read('src/styles/meridian3d.css')).not.toMatch(/\.site-header\s*\{[^}]*position:\s*relative/s);
  });

  it('does not render unsupported SignGuard Permit2 claims', () => {
    expect(read('src/components/visuals/ChamberVisuals.tsx')).not.toMatch(/permit2/i);
  });

  it('does not hide interactive project controls from accessibility APIs', () => {
    const body = read('src/pages/caseBodies.tsx');
    expect(body).not.toMatch(/aria-hidden="true"[^>]*>\s*<SalesgameVisual interactive/s);
  });
});
