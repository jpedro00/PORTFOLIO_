import { profile } from '../data/profile';
import { useI18n } from '../i18n';

/** Contact — the stelae return to the edges; the conversation sits between them. */
export function Contact() {
  const { t } = useI18n();
  return (
    <section id="contact" className="chapter contact" data-source="contact">
      <div className="contact-stela contact-stela--l" aria-hidden="true" />
      <div className="contact-stela contact-stela--r" aria-hidden="true" />
      <div className="wrap contact-inner">
        <div className="chapter-tag">
          <em>08</em> {t.contact.tag}
        </div>
        <h2 className="contact-headline">
          {t.contact.lines.map((l, i) => (
            <span key={i} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              {l}
            </span>
          ))}
        </h2>
        <p className="contact-sub reveal">{t.contact.sub}</p>
        <div className="contact-links reveal">
          <a className="mono contact-link" href={profile.socials.github} target="_blank" rel="noreferrer" data-cursor="↗">
            [ {t.contact.github} ]
          </a>
          {profile.socials.linkedin && (
            <a className="mono contact-link" href={profile.socials.linkedin} target="_blank" rel="noreferrer" data-cursor="↗">
              [ {t.contact.linkedin} ]
            </a>
          )}
          {profile.socials.email && (
            <a className="mono contact-link" href={`mailto:${profile.socials.email}`} data-cursor="↗">
              [ EMAIL ]
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
