import { useSyncExternalStore } from 'react';
import type { ProjectSlug } from '../data/projects';

/**
 * SYSTEM MEMORY — the portfolio remembers which systems were traced
 * this session. Real navigation state, sessionStorage only.
 */
const KEY = 'jp:traced';
const listeners = new Set<() => void>();
let cache: ProjectSlug[] = read();

function read(): ProjectSlug[] {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '[]') as ProjectSlug[];
  } catch {
    return [];
  }
}

export function markTraced(slug: ProjectSlug) {
  if (cache.includes(slug)) return;
  cache = [...cache, slug];
  try {
    sessionStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l());
}

export function useTraced(): ProjectSlug[] {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => cache,
    () => [] as ProjectSlug[],
  );
}
