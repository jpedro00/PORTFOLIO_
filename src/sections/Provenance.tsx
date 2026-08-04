import { useState } from 'react';
import { buildMeta } from '../generated/buildMeta';
import { useI18n } from '../i18n';

/** Real, reduced excerpt of src/features/lambda/lambda.ts — shown as evidence. */
const LAMBDA_EXCERPT = `const k = 1 - Math.pow(1 - 0.075, steps);
state.current = clamp01(lerp(state.current, state.target, k));
root.setProperty('--lambda', l.toFixed(4));
root.setProperty('--accent', \`rgb(\${r} \${g} \${b})\`);
subs.forEach((s) => s(state.current, now));`;

/**
 * PROVENANCE — the chapter that answers "did you actually build this?"
 * with evidence: the site's own engine, generated metrics, working method.
 */
export function Provenance() {
  const { t } = useI18n();
  const [layer, setLayer] = useState(0);
  const path = t.provenance.path;

  const fire = (name: string) => window.dispatchEvent(new Event(name));

  return (
    <section id="provenance" className="chapter provenance" data-source="provenance">
      <div className="wrap">
        <div className="chapter-tag">
          <em>04</em> {t.provenance.tag}
        </div>

        <p className="provenance-statement reveal">{t.provenance.statement}</p>

        <div className="provenance-grid">
          <div className="provenance-system reveal">
            <h3 className="mono provenance-h">{t.provenance.siteAsSystem}</h3>
            <ol className="lambda-pipeline">
              {t.provenance.lambdaPipeline.map((s, i) => (
                <li key={i}>
                  <span className="mono">{String(i).padStart(2, '0')}</span> {s}
                </li>
              ))}
            </ol>
            <p className="provenance-note">{t.provenance.lambdaNote}</p>
          </div>

          <figure className="provenance-code reveal">
            <pre>
              <code>{LAMBDA_EXCERPT}</code>
            </pre>
            <figcaption className="mono">{t.provenance.codeCaption}</figcaption>
          </figure>
        </div>

        <ul className="fingerprint-strip reveal" aria-label={t.atlas.fingerprintTitle}>
          <li className="mono">
            {buildMeta.sourceFiles} {t.atlas.fp.sourceFiles}
          </li>
          <li className="mono">
            {buildMeta.tsxComponents} {t.atlas.fp.tsxComponents}
          </li>
          <li className="mono">
            {buildMeta.tsModules} {t.atlas.fp.tsModules}
          </li>
          <li className="mono">
            {buildMeta.caseRoutes} {t.atlas.fp.caseRoutes}
          </li>
          <li className="mono">
            {buildMeta.languages} {t.atlas.fp.languages}
          </li>
          {buildMeta.commit && <li className="mono">{buildMeta.commit}</li>}
        </ul>

        <div className="provenance-method">
          <div className="workbench reveal">
            <h3 className="mono provenance-h">{t.provenance.workbenchTitle}</h3>
            <ol className="workbench-steps">
              {t.provenance.workbench.map((s) => (
                <li key={s} className="mono">
                  {s}
                </li>
              ))}
            </ol>
            <p className="provenance-note">{t.provenance.workbenchNote}</p>
          </div>

          <div className="stack-path reveal" data-source="labs">
            <h3 className="mono provenance-h">{t.provenance.pathTitle}</h3>
            <div className="stack-path-track" role="group" aria-label={t.provenance.pathTitle}>
              <span className="stack-path-line" style={{ width: `${(layer / (path.length - 1)) * 100}%` }} />
              {path.map((p, i) => (
                <button
                  key={p}
                  type="button"
                  className={`mono stack-path-step${i === layer ? ' is-active' : ''}${i < layer ? ' is-passed' : ''}`}
                  onClick={() => setLayer(i)}
                  onMouseEnter={() => setLayer(i)}
                  onFocus={() => setLayer(i)}
                  aria-pressed={i === layer}
                >
                  {p}
                </button>
              ))}
            </div>
            <p className="provenance-note">{t.provenance.pathNote}</p>
          </div>
        </div>

        <p className="provenance-bridge reveal">{t.provenance.bridge}</p>

        <div className="provenance-controls reveal">
          <button type="button" className="mono provenance-btn" onClick={() => fire('jp:toggle-source')}>
            [ {t.provenance.toggleSource} — S ]
          </button>
          <button
            type="button"
            className="mono provenance-btn"
            onClick={() => document.documentElement.classList.toggle('blueprint')}
          >
            [ {t.provenance.toggleBlueprint} — G ]
          </button>
          <button type="button" className="mono provenance-btn" onClick={() => fire('jp:open-atlas')}>
            [ {t.provenance.openAtlas} ]
          </button>
        </div>
      </div>
    </section>
  );
}
