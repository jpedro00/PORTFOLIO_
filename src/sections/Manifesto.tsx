import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '../i18n';
import { prefersReducedMotion } from '../lib/motion';
import { CipherText } from '../features/cipher/CipherText';

gsap.registerPlugin(ScrollTrigger);

/** Kinetic manifesto — the statement gains weight as you move through it. */
export function Manifesto() {
  const { t, lang } = useI18n();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { '--mwght': '340' },
        {
          '--mwght': '800',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [lang]);

  return (
    <section id="manifesto" className="chapter manifesto" ref={ref} data-source="manifesto">
      <div className="wrap">
        <div className="chapter-tag">
          <em>02</em> MANIFESTO
        </div>
        <p className="manifesto-text">
          {t.manifesto.lines.map((line, i) => (
            <span key={i} className="manifesto-line reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <CipherText text={line} seed={i + (lang === 'pt' ? 17 : 3)} />
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
