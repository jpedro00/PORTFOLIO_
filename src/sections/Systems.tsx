import { useEffect, useRef } from 'react';
import { projects } from '../data/projects';
import { useI18n } from '../i18n';
import { useTransition } from '../features/transition/TransitionProvider';
import { useTraced } from '../lib/systemMemory';
import { XnamaiVisual, NitrusVisual, SignguardVisual, SalesgameVisual } from '../components/visuals/ChamberVisuals';

const VISUALS = {
  xnamai: XnamaiVisual,
  nitrus: NitrusVisual,
  signguard: SignguardVisual,
  salesgame: SalesgameVisual,
} as const;

/** Selected Systems — four chambers, one language each, one grammar overall. */
export function Systems() {
  const { t } = useI18n();
  const { go } = useTransition();
  const traced = useTraced();
  const ref = useRef<HTMLElement>(null);

  // chambers wake as they enter the viewport (desktop hover intensifies via CSS)
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('active', e.isIntersecting)),
      { threshold: 0.35 },
    );
    root.querySelectorAll('.chamber').forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <section id="systems" className="chapter systems" ref={ref} data-source="systems">
      <div className="wrap">
        <div className="chapter-tag">
          <em>03</em> {t.systems.tag}
        </div>
        <p className="systems-intro reveal">{t.systems.intro}</p>
      </div>

      {projects.map((p) => {
        const c = t.cases[p.slug];
        const Visual = VISUALS[p.slug];
        return (
          <article key={p.slug} className={`chamber chamber--${p.slug}`}>
            <div className="wrap chamber-grid">
              <div className="chamber-info">
                <p className="mono chamber-index reveal">
                  {p.index}
                  {traced.includes(p.slug) && <span className="chamber-traced"> · {t.memory.traced}</span>}
                </p>
                <p className="mono chamber-kicker reveal">{c.tag}</p>
                <h3 className="chamber-title reveal">{c.title}</h3>
                <p className="chamber-summary reveal">{c.summary}</p>
                <ul className="chamber-stack reveal" aria-label="Stack">
                  {p.stack.slice(0, 4).map((s) => (
                    <li key={s} className="mono">
                      {s}
                    </li>
                  ))}
                </ul>
                <a
                  className="chamber-link mono reveal"
                  href={`/work/${p.slug}`}
                  data-cursor={t.meta.explore.toUpperCase()}
                  onClick={(e) => {
                    e.preventDefault();
                    go(`/work/${p.slug}`);
                  }}
                >
                  [ {t.meta.viewCase} → ]
                </a>
              </div>
              <div className="chamber-stage reveal">
                <Visual interactive />
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
