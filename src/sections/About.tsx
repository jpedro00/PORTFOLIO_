import { archive } from '../data/projects';
import { useI18n } from '../i18n';

/** About + Archive — the person behind the systems, and the smaller work. */
export function About() {
  const { t } = useI18n();
  return (
    <section id="about" className="chapter about" data-source="about">
      <div className="wrap about-grid">
        <div className="about-text">
          <div className="chapter-tag">
            <em>07</em> {t.about.tag}
          </div>
          {t.aboutAuthor.map((p, i) => (
            <p key={i} className="about-p reveal">
              {p}
            </p>
          ))}
        </div>

        <div className="about-archive">
          <h3 className="mono about-archive-title reveal">{t.about.archiveTitle}</h3>
          <ul className="archive-list">
            {archive.map((a) => {
              const copy = t.about.archive[a.id];
              return (
                <li key={a.id} className="archive-row reveal">
                  <span className="archive-name">{copy.title}</span>
                  <span className="archive-desc">{copy.desc}</span>
                  <span className="mono archive-stack">{a.stack.join(' · ')}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
