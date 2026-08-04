import { useI18n } from '../i18n';
import { CHAPTERS, useChapter } from '../lib/chapters';

/**
 * Constellation index — dark theme, wide screens. The home chapters
 * as faint stars; the current one burns brighter. Click to navigate.
 */
export function Constellation() {
  const { t } = useI18n();
  const active = useChapter();

  return (
    <nav className="constellation" aria-label="Chapters">
      {CHAPTERS.map((c) => (
        <button
          key={c.id}
          type="button"
          className={`constellation-star${active === c.id ? ' is-active' : ''}`}
          aria-label={`${c.n} ${t.chapters[c.id]}`}
          aria-current={active === c.id ? 'true' : undefined}
          onClick={() => document.getElementById(c.id)?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span />
        </button>
      ))}
    </nav>
  );
}
