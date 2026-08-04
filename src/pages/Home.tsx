import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../sections/Hero';
import { Manifesto } from '../sections/Manifesto';
import { Systems } from '../sections/Systems';
import { Provenance } from '../sections/Provenance';
import { Meridian } from '../sections/Meridian';
import { Chronos } from '../sections/Chronos';
import { About } from '../sections/About';
import { Contact } from '../sections/Contact';
import { useReveal } from '../hooks/useReveal';
import { CHAPTERS, setChapter } from '../lib/chapters';
import type { ChapterId } from '../lib/chapters';
import { useI18n } from '../i18n';

export function Home() {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useI18n();
  const loc = useLocation();
  useReveal(ref, [lang]);

  // track the current chapter for header + constellation
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setChapter(e.target.id as ChapterId);
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [lang]);

  // support /#section deep links (after route transitions too)
  useEffect(() => {
    if (loc.hash) {
      const el = document.getElementById(loc.hash.slice(1));
      if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'instant' as ScrollBehavior }));
    }
  }, [loc.hash]);

  useEffect(() => {
    document.title = 'João Pedro — Full Stack Developer & AI Engineer';
  }, []);

  return (
    <div ref={ref}>
      <Hero />
      <Manifesto />
      <Systems />
      <Provenance />
      <Meridian />
      <Chronos />
      <About />
      <Contact />
    </div>
  );
}
