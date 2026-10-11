import { useEffect, useRef } from 'react';
import { buildMeta } from '../../generated/buildMeta';
import { projects } from '../../data/projects';
import { useTraced } from '../../lib/systemMemory';
import { useI18n } from '../../i18n';

/**
 * ATLAS — a live map of the portfolio itself: module groups, real build
 * fingerprint (generated, never typed) and session memory. Esc closes.
 */
export default function Atlas({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();
  const traced = useTraced();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = [...panelRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])')];
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    document.documentElement.classList.add('atlas-open');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('atlas-open');
      returnFocus?.focus();
    };
  }, [onClose]);

  const fp: [string, string | number][] = [
    [t.atlas.fp.sourceFiles, buildMeta.sourceFiles],
    [t.atlas.fp.tsModules, buildMeta.tsModules],
    [t.atlas.fp.tsxComponents, buildMeta.tsxComponents],
    [t.atlas.fp.stylesheets, buildMeta.stylesheets],
    [t.atlas.fp.caseRoutes, buildMeta.caseRoutes],
    [t.atlas.fp.languages, buildMeta.languages],
    [t.atlas.fp.linesOfSource, buildMeta.linesOfSource],
  ];

  return (
    <div className="atlas" role="dialog" aria-modal="true" aria-label={t.atlas.title}>
      <div className="atlas-panel" ref={panelRef}>
        <header className="atlas-head">
          <div>
            <p className="mono atlas-kicker">04 // {t.atlas.title}</p>
            <p className="atlas-sub">{t.atlas.subtitle}</p>
          </div>
          <button ref={closeRef} type="button" className="mono atlas-close" onClick={onClose}>
            [ {t.atlas.close} ]
          </button>
        </header>

        <div className="atlas-map">
          {t.atlas.groups.map((g) => (
            <div key={g.name} className="atlas-group">
              <h3 className="mono atlas-group-name">{g.name}</h3>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="atlas-lower">
          <section className="atlas-fp">
            <h3 className="mono">{t.atlas.fingerprintTitle}</h3>
            <ul>
              {fp.map(([k, v]) => (
                <li key={k}>
                  <strong>{v}</strong> <span>{k}</span>
                </li>
              ))}
              {buildMeta.commit && (
                <li>
                  <strong>{buildMeta.commit}</strong> <span>{t.atlas.fp.commit}</span>
                </li>
              )}
              <li>
                <strong>{buildMeta.builtAt}</strong> <span>{t.atlas.fp.builtAt}</span>
              </li>
            </ul>
            <p className="atlas-note">{t.atlas.fingerprintNote}</p>
          </section>

          <section className="atlas-memory">
            <h3 className="mono">{t.atlas.memoryTitle}</h3>
            <ul>
              {projects.map((p) => (
                <li key={p.slug} className={traced.includes(p.slug) ? 'is-traced' : ''}>
                  <span className="mono">{p.index}</span> {t.cases[p.slug].title}
                  {traced.includes(p.slug) && <em className="mono"> · {t.memory.traced}</em>}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
