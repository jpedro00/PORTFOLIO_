import { useLocation } from 'react-router-dom';
import { useI18n } from '../i18n';
import { useTheme } from '../features/theme/theme';
import { useTransition } from '../features/transition/TransitionProvider';
import { CHAPTERS, useChapter } from '../lib/chapters';
import { Seal } from './Seal';

export function Header() {
  const { t, toggle: toggleLang } = useI18n();
  const { theme, toggle: toggleTheme } = useTheme();
  const { go } = useTransition();
  const loc = useLocation();
  const chapter = useChapter();
  const onHome = loc.pathname === '/';

  const meta = CHAPTERS.find((c) => c.id === chapter);
  const chapterLabel = meta ? `${meta.n} — ${t.chapters[chapter]}` : '';

  const anchor = (id: string) => (e: React.MouseEvent) => {
    if (onHome) {
      e.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      e.preventDefault();
      go(`/#${id}`);
    }
  };

  return (
    <header className="site-header">
      <a
        href="/"
        className="header-seal"
        aria-label="João Pedro — home"
        data-cursor=""
        onClick={(e) => {
          e.preventDefault();
          if (onHome) window.scrollTo({ top: 0, behavior: 'smooth' });
          else go('/');
        }}
        onPointerDown={(e) => {
          // long-press the seal → blueprint mode
          const timer = window.setTimeout(() => document.documentElement.classList.toggle('blueprint'), 650);
          const clear = () => {
            window.clearTimeout(timer);
            e.currentTarget?.removeEventListener?.('pointerup', clear);
          };
          e.currentTarget.addEventListener('pointerup', clear, { once: true });
          e.currentTarget.addEventListener('pointerleave', clear, { once: true });
        }}
      >
        <Seal />
      </a>

      {onHome && (
        <span className="header-chapter mono" aria-hidden="true">
          {chapterLabel}
        </span>
      )}

      <nav className="header-nav" aria-label="Main">
        <a href="/#systems" className="mono" onClick={anchor('systems')}>
          {t.nav.work}
        </a>
        <a href="/#about" className="mono" onClick={anchor('about')}>
          {t.nav.about}
        </a>
        <a href="/#contact" className="mono" onClick={anchor('contact')}>
          {t.nav.contact}
        </a>
        <button type="button" className="mono header-btn" onClick={toggleTheme} aria-label={t.meta.theme}>
          {theme === 'dark' ? '☾' : '☀'}
        </button>
        <button type="button" className="mono header-btn" onClick={toggleLang} aria-label={t.meta.lang}>
          {t.meta.langShort}
        </button>
      </nav>
    </header>
  );
}
