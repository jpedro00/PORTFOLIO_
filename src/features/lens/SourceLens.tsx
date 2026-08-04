import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { sourceMap } from '../../data/sourceMap';
import { useI18n } from '../../i18n';

/**
 * SOURCE LENS — press S (or the SOURCE control) and the interface reveals
 * which real files build each part of the experience. Editorial, not devtools.
 * Registry lives in src/data/sourceMap.ts; sections opt in via data-source="id".
 */

interface Tag {
  id: string;
  top: number;
  files: string[];
}

export function SourceLens() {
  const { t, lang } = useI18n();
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [tags, setTags] = useState<Tag[]>([]);

  const measure = useCallback(() => {
    const found: Tag[] = [];
    document.querySelectorAll<HTMLElement>('[data-source]').forEach((el) => {
      const id = el.dataset.source!;
      const entry = sourceMap.find((s) => s.id === id);
      if (!entry) return;
      const rect = el.getBoundingClientRect();
      found.push({ id, top: rect.top + window.scrollY + 8, files: entry.files });
    });
    setTags(found);
  }, []);

  const toggle = useCallback(() => {
    setOpen((o) => {
      const next = !o;
      document.documentElement.classList.toggle('source-lens', next);
      return next;
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable) return;
      if (e.key.toLowerCase() === 's' && !e.metaKey && !e.ctrlKey && !e.altKey) toggle();
      if (e.key === 'Escape' && open) toggle();
    };
    const onToggle = () => toggle();
    window.addEventListener('keydown', onKey);
    window.addEventListener('jp:toggle-source', onToggle);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('jp:toggle-source', onToggle);
    };
  }, [toggle, open]);

  useEffect(() => {
    if (!open) return;
    // measure once the frame settles (also avoids sync setState in the effect body)
    const t0 = window.setTimeout(measure, 0);
    const t1 = window.setTimeout(measure, 350); // after reveals settle
    window.addEventListener('resize', measure);
    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.removeEventListener('resize', measure);
    };
  }, [open, measure, loc.pathname, lang]);

  // route change while open: remeasure after transition
  useEffect(() => {
    if (open) {
      const t2 = window.setTimeout(measure, 900);
      return () => window.clearTimeout(t2);
    }
  }, [loc.pathname, open, measure]);

  if (!open) return null;

  return (
    <div className="lens-layer" aria-label="Source lens">
      {tags.map((tag) => (
        <div key={tag.id} className="lens-tag" style={{ top: tag.top }}>
          <span className="mono lens-tag-head">SOURCE</span>
          {tag.files.map((f) => (
            <span key={f} className="mono lens-file">
              {f}
            </span>
          ))}
        </div>
      ))}
      <div className="lens-badge mono" role="status">
        {t.lens.badge}
        <span className="lens-note">{t.lens.note}</span>
      </div>
    </div>
  );
}
