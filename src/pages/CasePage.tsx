import { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { useI18n } from '../i18n';
import { useTransition } from '../features/transition/TransitionProvider';
import { useReveal } from '../hooks/useReveal';
import { Meander } from '../components/Meander';
import { NotFound } from './NotFound';
import { CASE_BODIES } from './caseBodies';
import { DnaStrip, HandsOnBadge } from '../components/case/CasePrimitives';
import { markTraced } from '../lib/systemMemory';

/**
 * Case shell — shared frame (back, header, next-system loop) delegating the
 * body to a per-project editorial structure. Marks the system as TRACED in
 * session memory (real navigation state).
 */
export function CasePage() {
  const { slug } = useParams();
  const { t, lang } = useI18n();
  const { go } = useTransition();
  const ref = useRef<HTMLElement>(null);
  const project = projects.find((p) => p.slug === slug);

  useReveal(ref, [slug, lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (project) {
      document.title = `${t.cases[project.slug].title} — João Pedro`;
      markTraced(project.slug);
    }
  }, [project, t]);

  // visual stages wake on scroll here too
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('active', e.isIntersecting)),
      { threshold: 0.3 },
    );
    root.querySelectorAll('.case-stage').forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [slug]);

  if (!project) return <NotFound />;

  const c = t.cases[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const nextCopy = t.cases[next.slug];
  const Body = CASE_BODIES[project.slug];

  return (
    <article className={`case case--${project.slug}`} ref={ref} data-source="case">
      <header className="case-head">
        <div className="wrap">
          <a
            className="mono case-back"
            href="/#systems"
            data-cursor="←"
            onClick={(e) => {
              e.preventDefault();
              go('/#systems');
            }}
          >
            ← {t.meta.back}
          </a>
          <p className="mono case-index reveal">{project.index} / 04</p>
          <p className="mono case-kicker reveal">{c.tag}</p>
          <h1 className="case-title reveal">{c.title}</h1>
          <p className="case-summary reveal">{c.summary}</p>
          <DnaStrip project={project} />
          <HandsOnBadge project={project} />
        </div>
      </header>

      <div className="wrap case-wrap">
        <Body project={project} />

        <Meander />

        <a
          className="case-next reveal"
          href={`/work/${next.slug}`}
          data-cursor="→"
          onClick={(e) => {
            e.preventDefault();
            go(`/work/${next.slug}`);
          }}
        >
          <span className="mono">{t.meta.next} — {next.index}</span>
          <span className="case-next-title">{nextCopy.title} →</span>
        </a>
      </div>
    </article>
  );
}
