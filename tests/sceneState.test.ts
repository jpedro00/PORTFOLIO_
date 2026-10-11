import { describe, expect, it } from 'vitest';
import { deriveSceneState, shouldRenderScene } from '../src/features/meridian3d/sceneState';

describe('MERIDIAN scene state', () => {
  it('clamps inputs and maps each project to a distinct motif', () => {
    expect(deriveSceneState({ lambda: -1, progress: 2, project: 'xnamai' })).toMatchObject({ lambda: 0, progress: 1, motif: 'grid' });
    expect(deriveSceneState({ lambda: 0.5, progress: 0.5, project: 'nitrus' }).motif).toBe('conversation');
    expect(deriveSceneState({ lambda: 0.5, progress: 0.5, project: 'signguard' }).motif).toBe('lens');
    expect(deriveSceneState({ lambda: 0.5, progress: 0.5, project: 'salesgame' }).motif).toBe('board');
  });

  it('marks reduced motion as static', () => {
    expect(deriveSceneState({ lambda: 1, progress: 0.8, project: null, reducedMotion: true }).static).toBe(true);
  });

  it('avoids the full renderer for reduced motion and constrained touch input', () => {
    expect(shouldRenderScene({ reducedMotion: false, coarsePointer: false })).toBe(true);
    expect(shouldRenderScene({ reducedMotion: true, coarsePointer: false })).toBe(false);
    expect(shouldRenderScene({ reducedMotion: false, coarsePointer: true })).toBe(false);
  });
});
