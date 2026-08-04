/**
 * SOURCE LENS registry — which real files build each part of the experience.
 * Sections/components annotate themselves with data-source="<id>"; the lens
 * reads this registry. No scattered DOM queries, no invented paths.
 */
export interface SourceEntry {
  id: string;
  files: string[];
}

export const sourceMap: SourceEntry[] = [
  { id: 'hero', files: ['src/sections/Hero.tsx', 'src/features/lambda/lambda.ts'] },
  { id: 'manifesto', files: ['src/sections/Manifesto.tsx'] },
  { id: 'systems', files: ['src/sections/Systems.tsx', 'src/components/visuals/ChamberVisuals.tsx'] },
  { id: 'provenance', files: ['src/sections/Provenance.tsx', 'scripts/generate-build-meta.mjs'] },
  { id: 'meridian', files: ['src/sections/Meridian.tsx', 'src/features/lambda/lambda.ts'] },
  { id: 'chronos', files: ['src/sections/Chronos.tsx'] },
  { id: 'about', files: ['src/sections/About.tsx', 'src/data/profile.ts'] },
  { id: 'contact', files: ['src/sections/Contact.tsx', 'src/features/transition/TransitionProvider.tsx'] },
  { id: 'case', files: ['src/pages/CasePage.tsx', 'src/components/case/CasePrimitives.tsx'] },
  { id: 'labs', files: ['src/components/case/CaseLabs.tsx'] },
];
