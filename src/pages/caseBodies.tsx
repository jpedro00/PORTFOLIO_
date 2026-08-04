import type { ComponentType } from 'react';
import type { Project, ProjectSlug } from '../data/projects';
import { useI18n } from '../i18n';
import {
  DecisionLedger,
  FlowSteps,
  IncidentTrace,
  NarrativeBlock,
  OwnershipMap,
  RelatedLink,
  SectionBlock,
  StackBlock,
} from '../components/case/CasePrimitives';
import { NitrusLab, SalesgameLab, SignguardLab, XnamaiLab } from '../components/case/CaseLabs';
import { NitrusVisual, SalesgameVisual, SignguardVisual, XnamaiVisual } from '../components/visuals/ChamberVisuals';

/**
 * Each case has its OWN editorial structure — an operations dossier, a network
 * study, a security report, a simulation log — sharing primitives, never a
 * single linear template.
 */

interface BodyProps {
  project: Project;
}

/* 01 — xNaMai: STATE MACHINE / OPERATIONS SYSTEM */
function XnamaiBody({ project }: BodyProps) {
  const { t } = useI18n();
  const c = t.cases.xnamai;
  const L = t.caseLabels;
  return (
    <div className="case-body case-body--ops">
      <OwnershipMap project={project} />
      <NarrativeBlock label={L.overview} text={c.overview} />
      <SectionBlock label={t.caseExtra.labels.lab}>
        <XnamaiLab />
      </SectionBlock>
      <NarrativeBlock label={L.problem} text={c.problem} />
      <SectionBlock label={L.system}>
        <ul className="case-list">
          {c.system.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </SectionBlock>
      <div className="case-stage active reveal" aria-hidden="true">
        <XnamaiVisual interactive />
      </div>
      <NarrativeBlock label={L.role} text={t.caseExtra.xnamai.role} />
      <IncidentTrace slug="xnamai" />
      <FlowSteps slug="xnamai" />
      <DecisionLedger slug="xnamai" />
      <SectionBlock label={L.results}>
        <ul className="case-list case-list--results">
          {c.results.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </SectionBlock>
      <StackBlock project={project} />
      <RelatedLink project={project} />
    </div>
  );
}

/* 02 — NITRUS: INTELLIGENCE NETWORK / ARCHITECTURE EVOLUTION */
const NITRUS_MODULES = ['EXEC SUMMARY', 'REVENUE FORECAST', 'PIPELINE HEALTH', 'LEAD SCORING', 'ROUTINE', 'CAPACITY', 'RETENTION'];

function NitrusBody({ project }: BodyProps) {
  const { t } = useI18n();
  const c = t.cases.nitrus;
  const L = t.caseLabels;
  const X = t.caseExtra.labels;
  return (
    <div className="case-body case-body--network">
      <NarrativeBlock label={L.overview} text={c.overview} />
      <div className="case-stage active reveal" aria-hidden="true">
        <NitrusVisual />
      </div>
      <SectionBlock label={L.system} className="case-beforeafter-wrap">
        <div className="case-beforeafter">
          <div className="ba ba--before reveal">
            <p className="mono ba-k">{X.before}</p>
            <div className="ba-monolith">
              {NITRUS_MODULES.map((m) => (
                <span key={m} className="mono">
                  {m}
                </span>
              ))}
            </div>
          </div>
          <span className="mono ba-arrow" aria-hidden="true">
            →
          </span>
          <div className="ba ba--after reveal">
            <p className="mono ba-k">{X.after}</p>
            <div className="ba-modules">
              {NITRUS_MODULES.map((m) => (
                <span key={m} className="mono ba-module">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
        <ul className="case-list">
          {c.system.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </SectionBlock>
      <NarrativeBlock label={L.role} text={t.caseExtra.nitrus.role} />
      <OwnershipMap project={project} />
      <IncidentTrace slug="nitrus" />
      <DecisionLedger slug="nitrus" />
      <SectionBlock label={t.caseExtra.labels.lab}>
        <NitrusLab />
      </SectionBlock>
      <FlowSteps slug="nitrus" horizontal />
      <SectionBlock label={L.results}>
        <ul className="case-list case-list--results">
          {c.results.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </SectionBlock>
      <StackBlock project={project} />
      <RelatedLink project={project} />
    </div>
  );
}

/* 03 — SignGuard: INSPECTION / SECURITY REPORT (clinical) */
function SignguardBody({ project }: BodyProps) {
  const { t } = useI18n();
  const c = t.cases.signguard;
  const L = t.caseLabels;
  return (
    <div className="case-body case-body--report">
      <NarrativeBlock label={L.overview} text={c.overview} />
      <SectionBlock label={t.caseExtra.labels.lab}>
        <SignguardLab />
      </SectionBlock>
      <NarrativeBlock label={L.problem} text={c.problem} />
      <SectionBlock label={L.system} className="case-report-findings">
        <ol className="report-list">
          {c.system.map((s, i) => (
            <li key={i}>
              <span className="mono report-n">{String(i + 1).padStart(2, '0')}</span>
              {s}
            </li>
          ))}
        </ol>
      </SectionBlock>
      <div className="case-stage active reveal" aria-hidden="true">
        <SignguardVisual />
      </div>
      <NarrativeBlock label={L.role} text={t.caseExtra.signguard.role} />
      <OwnershipMap project={project} />
      <IncidentTrace slug="signguard" />
      <DecisionLedger slug="signguard" />
      <SectionBlock label={L.results}>
        <ul className="case-list case-list--results">
          {c.results.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </SectionBlock>
      <StackBlock project={project} />
      <RelatedLink project={project} />
    </div>
  );
}

/* 04 — SalesGame: SIMULATION / STATE MACHINE */
function SalesgameBody({ project }: BodyProps) {
  const { t } = useI18n();
  const c = t.cases.salesgame;
  const L = t.caseLabels;
  return (
    <div className="case-body case-body--sim">
      <NarrativeBlock label={L.overview} text={c.overview} />
      <SectionBlock label={t.caseExtra.labels.lab}>
        <SalesgameLab />
      </SectionBlock>
      <div className="case-stage active reveal" aria-hidden="true">
        <SalesgameVisual interactive />
      </div>
      <SectionBlock label={L.system}>
        <ul className="case-list">
          {c.system.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </SectionBlock>
      <NarrativeBlock label={L.role} text={t.caseExtra.salesgame.role} />
      <OwnershipMap project={project} />
      <IncidentTrace slug="salesgame" />
      <DecisionLedger slug="salesgame" />
      <FlowSteps slug="salesgame" />
      <SectionBlock label={L.results}>
        <ul className="case-list case-list--results">
          {c.results.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </SectionBlock>
      <StackBlock project={project} />
      <RelatedLink project={project} />
    </div>
  );
}

export const CASE_BODIES: Record<ProjectSlug, ComponentType<BodyProps>> = {
  xnamai: XnamaiBody,
  nitrus: NitrusBody,
  signguard: SignguardBody,
  salesgame: SalesgameBody,
};
