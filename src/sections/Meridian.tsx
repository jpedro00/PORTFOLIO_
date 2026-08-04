import { useState } from 'react';
import { useI18n } from '../i18n';

/**
 * Meridian — the two poles as a live field. Phase II: capabilities answer
 * back (hover/focus drives the field stage), and the Intelligence Layer
 * proves the "AI Engineer" half with architecture, not adjectives.
 */
export function Meridian() {
  const { t } = useI18n();
  const [cap, setCap] = useState<number | null>(null);
  const stage = cap === null ? null : t.capStage[cap];

  return (
    <section id="meridian" className="chapter meridian" data-source="meridian">
      <div className="wrap">
        <div className="chapter-tag">
          <em>05</em> {t.meridian.tag}
        </div>
        <p className="meridian-intro mono reveal">{t.meridian.intro}</p>

        <div className="meridian-field reveal">
          <div className="meridian-pole meridian-pole--eng">
            <h3 className="meridian-pole-title">{t.meridian.engTitle}</h3>
            <ul>
              {t.meridian.engList.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div className="meridian-axis" aria-hidden="true">
            <span className="meridian-marker" />
          </div>
          <div className="meridian-pole meridian-pole--int">
            <h3 className="meridian-pole-title">{t.meridian.intTitle}</h3>
            <ul>
              {t.meridian.intList.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="meridian-caps-head reveal">
          <h3 className="mono meridian-cap-title">{t.meridian.capTitle}</h3>
          <p className="mono meridian-caps-hint">{t.intel.capsHint}</p>
        </div>

        <div className="meridian-caps-grid">
          <ul className="capabilities" onMouseLeave={() => setCap(null)}>
            {t.meridian.capabilities.map((c, i) => (
              <li
                key={c.n}
                className={`capability reveal${cap === i ? ' is-active' : ''}`}
                onMouseEnter={() => setCap(i)}
                onFocus={() => setCap(i)}
                tabIndex={0}
              >
                <span className="mono capability-n">{c.n}</span>
                <span className="capability-t">{c.t}</span>
                <span className="capability-d">{c.d}</span>
              </li>
            ))}
          </ul>

          <aside className="cap-stage reveal" aria-live="polite">
            {stage ? (
              <ul key={cap} className="cap-stage-words">
                {stage.map((w, i) => (
                  <li key={w} className="mono" style={{ animationDelay: `${i * 90}ms` }}>
                    {w}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="cap-stage-idle mono" aria-hidden="true">
                λ
              </span>
            )}
          </aside>
        </div>

        <div className="intel reveal" data-source="meridian">
          <h3 className="mono provenance-h">{t.intel.title}</h3>
          <p className="intel-intro">{t.intel.intro}</p>
          <ul className="intel-layers">
            {t.intel.layers.map((l) => (
              <li key={l.k}>
                <span className="mono intel-k">{l.k}</span>
                <span className="intel-d">{l.d}</span>
              </li>
            ))}
          </ul>
          <div className="intel-anatomy">
            <h4 className="mono intel-anatomy-title">{t.intel.anatomyTitle}</h4>
            <ol className="intel-anatomy-flow">
              {t.intel.anatomy.map((s, i) => (
                <li key={s} className="mono" style={{ transitionDelay: `${i * 50}ms` }}>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
