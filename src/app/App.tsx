import { Suspense, lazy, useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { I18nProvider, useI18n } from '../i18n';
import { TransitionProvider } from '../features/transition/TransitionProvider';
import { startLambda } from '../features/lambda/lambda';
import { Blueprint } from '../features/blueprint/Blueprint';
import { SourceLens } from '../features/lens/SourceLens';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Cursor } from '../components/Cursor';
import { Constellation } from '../components/Constellation';
import { Home } from '../pages/Home';
import { CasePage } from '../pages/CasePage';
import { NotFound } from '../pages/NotFound';
import { useIdle } from '../hooks/useIdle';
import { SceneErrorBoundary } from '../features/meridian3d/SceneErrorBoundary';

const Atlas = lazy(() => import('../features/atlas/Atlas'));
const MeridianScene = lazy(() => import('../features/meridian3d/MeridianScene'));

function AtlasHost() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const openIt = () => setOpen(true);
    window.addEventListener('jp:open-atlas', openIt);
    return () => window.removeEventListener('jp:open-atlas', openIt);
  }, []);
  if (!open) return null;
  return (
    <Suspense fallback={null}>
      <Atlas onClose={() => setOpen(false)} />
    </Suspense>
  );
}

function Shell() {
  const { t } = useI18n();
  useIdle(30000);

  useEffect(() => {
    startLambda();
  }, []);

  return (
    <TransitionProvider>
      <a className="skip-link" href="#main">
        {t.meta.skip}
      </a>
      <Header />
      <SceneErrorBoundary><Suspense fallback={null}><MeridianScene /></Suspense></SceneErrorBoundary>
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CasePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Constellation />
      <Cursor />
      <Blueprint />
      <SourceLens />
      <AtlasHost />
    </TransitionProvider>
  );
}

export function App() {
  return (
    <I18nProvider>
      <Shell />
    </I18nProvider>
  );
}
