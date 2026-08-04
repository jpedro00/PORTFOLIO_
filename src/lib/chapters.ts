import { useSyncExternalStore } from 'react';

/** Chapters of the home narrative — indices appear in the UI and the constellation. */
export const CHAPTERS = [
  { id: 'hero', n: '01' },
  { id: 'manifesto', n: '02' },
  { id: 'systems', n: '03' },
  { id: 'provenance', n: '04' },
  { id: 'meridian', n: '05' },
  { id: 'chronos', n: '06' },
  { id: 'about', n: '07' },
  { id: 'contact', n: '08' },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]['id'];

let current: ChapterId = 'hero';
const listeners = new Set<() => void>();

export function setChapter(id: ChapterId) {
  if (id === current) return;
  current = id;
  listeners.forEach((l) => l());
}

export function useChapter(): ChapterId {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => 'hero' as ChapterId,
  );
}
