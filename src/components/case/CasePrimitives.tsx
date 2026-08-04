import type { ReactNode } from 'react';
import type { Project, ProjectSlug } from '../../data/projects';
import { useI18n } from '../../i18n';
import { useTransition } from '../../features/transition/TransitionProvider';

/**
 * Case primitives — shared by all case bodies, composed differently by each.
 * PROOF > CLAIM: these render evidence (ownership, incidents, decisions),
 * never percentages, never invented metrics.
 */

export function SectionBlock({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return (
    <section className={`case-section reveal ${className}`}>
      <h2 className="mono case-label">{label}</h2>
      {children}
    </section>
  );
}

export function NarrativeBlock({ label, text }: { label: string; text: string }) {
  return (
    <SectionBlock label={label}>
      <p>{text}</p>
    </SectionBlock>
  );
}

/** WHAT I TOUCHED — architectural line with qualitative states. */
export function OwnershipMap({ project }: { project: Project }) {
  const { t } = useI18n();
  return (
    <SectionBlock label={t.caseExtra.labels.ownership} className="case-ownership">
      <ul className="ownership-map">
        {project.ownership.map((o) => (
          <li key={o.area} className="ownership-row">
            <span className="mono ownership-area">{o.area}</span>
            <span className="ownership-line" aria-hidden="true">
              <i />
            </span>
            <span className={`mono ownership-state ownership-state--${o.state.toLowerCase()}`}>
              {t.ownershipStates[o.state]}
            </span>
          </li>
        ))}
      </ul>
    </SectionBlock>
  );
}

/** INCIDENT — symptom → trace → cause → decision → fix → validation. */
export function IncidentTrace({ slug }: { slug: ProjectSlug }) {
  const { t } = useI18n();
  const inc = t.caseExtra[slug].incident;
  const L = t.caseExtra.labels;
  const stages: [string, ReactNode][] = [
    [L.symptom, inc.symptom],
    [
      L.trace,
      <ul className="incident-trace-list" key="tr">
        {inc.trace.map((x) => (
          <li key={x} className="mono">
            {x}
          </li>
        ))}
      </ul>,
    ],
    [L.cause, inc.cause],
    [L.decision, inc.decision],
    [L.fix, inc.fix],
    [L.validation, inc.validation],
  ];
  return (
    <SectionBlock label={`${L.incident} — ${inc.title}`} className="case-incident">
      <ol className="incident">
        {stages.map(([k, v], i) => (
          <li key={k} className="incident-stage reveal" style={{ transitionDelay: `${i * 60}ms` }}>
            <span className="mono incident-k">{k}</span>
            <div className="incident-v">{v}</div>
          </li>
        ))}
      </ol>
    </SectionBlock>
  );
}

/** DECISION LEDGER — decision / why / alternative / rejected because. */
export function DecisionLedger({ slug }: { slug: ProjectSlug }) {
  const { t } = useI18n();
  const L = t.caseExtra.labels;
  return (
    <SectionBlock label={L.ledger} className="case-ledger">
      <ul className="ledger">
        {t.caseExtra[slug].ledger.map((d) => (
          <li key={d.decision} className="ledger-entry reveal">
            <h3 className="ledger-decision">{d.decision}</h3>
            <dl className="ledger-grid">
              <dt className="mono">{L.why}</dt>
              <dd>{d.why}</dd>
              <dt className="mono">{L.alternative}</dt>
              <dd>{d.alternative}</dd>
              <dt className="mono">{L.whyNot}</dt>
              <dd>{d.whyNot}</dd>
            </dl>
          </li>
        ))}
      </ul>
    </SectionBlock>
  );
}

/** PROJECT DNA — real category fingerprint, no percentages. */
export function DnaStrip({ project }: { project: Project }) {
  const { t } = useI18n();
  return (
    <p className="case-dna" aria-label={t.caseExtra.labels.dna}>
      {project.dna.map((d) => (
        <span key={d} className="mono case-dna-item">
          {d}
        </span>
      ))}
    </p>
  );
}

/** HANDS-ON — small signature, factual areas. */
export function HandsOnBadge({ project }: { project: Project }) {
  const { t } = useI18n();
  return (
    <p className="mono case-handson reveal">
      {t.caseExtra.labels.handsOn} — {project.ownership.map((o) => o.area).join(' / ')}
    </p>
  );
}

export function FlowSteps({ slug, horizontal = false }: { slug: ProjectSlug; horizontal?: boolean }) {
  const { t } = useI18n();
  const c = t.cases[slug];
  return (
    <SectionBlock label={t.caseLabels.flow}>
      <ol className={`case-flow${horizontal ? ' case-flow--h' : ''}`}>
        {c.flow.map((f, i) => (
          <li key={f.k} className="case-flow-step reveal" style={{ transitionDelay: `${i * 60}ms` }}>
            <span className="mono case-flow-k">{f.k}</span>
            <span className="case-flow-d">{f.d}</span>
          </li>
        ))}
      </ol>
    </SectionBlock>
  );
}

export function StackBlock({ project }: { project: Project }) {
  const { t } = useI18n();
  return (
    <SectionBlock label={t.caseLabels.stack}>
      <ul className="case-stack">
        {project.stack.map((s) => (
          <li key={s} className="mono">
            {s}
          </li>
        ))}
      </ul>
      {project.privateCodebase && !project.repo && (
        <p className="mono case-private">{t.caseExtra.labels.privateCode}</p>
      )}
      {(project.repo || project.url) && (
        <p className="case-links">
          {project.repo && (
            <a className="mono" href={project.repo} target="_blank" rel="noreferrer">
              [ REPOSITORY ↗ ]
            </a>
          )}
          {project.url && (
            <a className="mono" href={project.url} target="_blank" rel="noreferrer">
              [ LIVE ↗ ]
            </a>
          )}
        </p>
      )}
    </SectionBlock>
  );
}

/** Cross-system link — the portfolio as a network, not isolated pages. */
export function RelatedLink({ project }: { project: Project }) {
  const { t } = useI18n();
  const { go } = useTransition();
  if (!project.related) return null;
  const target = project.related;
  return (
    <p className="case-related reveal">
      <span className="mono case-related-k">{t.caseExtra.labels.related} · {target.concept}</span>
      <a
        href={`/work/${target.slug}`}
        className="case-related-link"
        data-cursor="→"
        onClick={(e) => {
          e.preventDefault();
          go(`/work/${target.slug}`);
        }}
      >
        {t.cases[target.slug].title} →
      </a>
    </p>
  );
}
