import { useEffect } from 'react';

/**
 * Blueprint mode — press G (or long-press the seal) and the site
 * exposes its own construction: 12-col grid, baseline, φ line.
 */
export function Blueprint() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable) return;
      if (e.key.toLowerCase() === 'g' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        document.documentElement.classList.toggle('blueprint');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="blueprint-layer" aria-hidden="true">
      <div className="blueprint-cols" />
      <div className="blueprint-baseline" />
      <div className="blueprint-phi" />
      <div className="blueprint-badge">BLUEPRINT // ACTIVE — G</div>
    </div>
  );
}
