import type { ProjectSlug } from '../../data/projects';

export type SceneMotif = 'meridian' | 'grid' | 'conversation' | 'lens' | 'board';

export function shouldRenderScene(input: { reducedMotion: boolean; coarsePointer: boolean }) {
  return !input.reducedMotion && !input.coarsePointer;
}

export function deriveSceneState(input: { lambda: number; progress: number; project: ProjectSlug | null; reducedMotion?: boolean }) {
  const motifs: Record<ProjectSlug, SceneMotif> = { xnamai: 'grid', nitrus: 'conversation', signguard: 'lens', salesgame: 'board' };
  return {
    lambda: Math.max(0, Math.min(1, input.lambda)),
    progress: Math.max(0, Math.min(1, input.progress)),
    motif: input.project ? motifs[input.project] : 'meridian',
    static: Boolean(input.reducedMotion),
  };
}
