import { useI18n } from '../i18n';
import { useTransition } from '../features/transition/TransitionProvider';

export function NotFound() {
  const { t } = useI18n();
  const { go } = useTransition();
  return (
    <div className="wrap notfound">
      <p className="mono">404 // ROUTE NOT FOUND</p>
      <a
        className="mono chamber-link"
        href="/"
        onClick={(e) => {
          e.preventDefault();
          go('/');
        }}
      >
        [ {t.meta.back} → ]
      </a>
    </div>
  );
}
