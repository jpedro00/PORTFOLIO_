import { useI18n } from '../i18n';

/** Chronos — experience as a timeline. True role, true dates, nothing inflated. */
export function Chronos() {
  const { t } = useI18n();
  return (
    <section id="chronos" className="chapter chronos" data-source="chronos">
      <div className="wrap">
        <div className="chapter-tag">
          <em>06</em> {t.chronos.tag}
        </div>

        <ol className="chronos-track">
          {t.chronos.entries.map((e, index) => (
            <li key={`${e.org}-${e.period}-${e.role}`} className="chronos-entry reveal">
              <p className="mono chronos-period">
                {e.period} {index === t.chronos.entries.length - 1 && <em>{t.chronos.now}</em>}
              </p>
              <h3 className="chronos-org">{e.org}</h3>
              <p className="chronos-role">{e.role}</p>
              <ul className="chronos-points">
                {e.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
          <li className="chronos-entry chronos-entry--edu reveal">
            <p className="mono chronos-period">—</p>
            <h3 className="chronos-org">{t.chronos.education.org}</h3>
            <p className="chronos-role">{t.chronos.education.course}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
