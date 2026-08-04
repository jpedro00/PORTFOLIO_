import { profile } from '../data/profile';
import { useI18n } from '../i18n';
import { projects } from '../data/projects';
import { useTraced } from '../lib/systemMemory';

export function Footer() {
  const { t } = useI18n();
  const traced = useTraced();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="mono">{profile.name.toUpperCase()}</p>
          <p className="mono footer-dim">
            {t.footer.place} · {profile.year}
          </p>
        </div>
        <div className="footer-links">
          <a className="mono" href={profile.socials.github} target="_blank" rel="noreferrer" data-cursor="↗">
            GITHUB
          </a>
          {profile.socials.linkedin && (
            <a className="mono" href={profile.socials.linkedin} target="_blank" rel="noreferrer" data-cursor="↗">
              LINKEDIN
            </a>
          )}
        </div>
        <div className="footer-controls" role="group" aria-label="System controls">
          <button
            type="button"
            className="mono footer-ctl"
            onClick={() => document.documentElement.classList.toggle('blueprint')}
          >
            {t.controls.blueprint} · {t.controls.blueprintHint}
          </button>
          <button
            type="button"
            className="mono footer-ctl"
            onClick={() => window.dispatchEvent(new Event('jp:toggle-source'))}
          >
            {t.controls.source} · {t.controls.sourceHint}
          </button>
          <button
            type="button"
            className="mono footer-ctl"
            onClick={() => window.dispatchEvent(new Event('jp:open-atlas'))}
          >
            {t.controls.atlas}
          </button>
        </div>
        <div className="footer-meta">
          {traced.length > 0 && (
            <p className="mono footer-dim">
              {t.memory.tracedCount} // {traced.length} / {projects.length}
            </p>
          )}
          <p className="mono footer-dim status-line">
            <span className="when-active">{t.meta.statusActive}</span>
            <span className="when-idle">{t.meta.statusIdle}</span>
          </p>
          <p className="mono footer-dim">
            {profile.utc} · λ · {t.footer.built}
          </p>
        </div>
      </div>
    </footer>
  );
}
