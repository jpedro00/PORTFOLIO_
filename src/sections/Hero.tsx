import { useEffect, useRef, useState } from 'react';
import { onFrame, setLambdaTarget } from '../features/lambda/lambda';
import { useI18n } from '../i18n';
import { profile } from '../data/profile';

export function Hero() {
  const { t } = useI18n();
  const [icarus, setIcarus] = useState(false);
  const slider = useRef<HTMLInputElement>(null);

  // Icarus — hold λ at an extreme long enough and the sun answers.
  useEffect(() => {
    let extremeSince = 0;
    let cooldownUntil = 0;
    let timeout = 0;
    const off = onFrame((l, now) => {
      const extreme = l > 0.985 || l < 0.015;
      if (!extreme) {
        extremeSince = 0;
        return;
      }
      if (!extremeSince) extremeSince = now;
      if (now - extremeSince > 800 && now > cooldownUntil) {
        cooldownUntil = now + 16000;
        setIcarus(true);
        window.clearTimeout(timeout);
        timeout = window.setTimeout(() => setIcarus(false), 2400);
      }
    });
    return () => {
      off();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <section id="hero" className="hero" data-source="hero" aria-label="João Pedro — Tech Lead and AI Engineer">
      <div className="hero-field" aria-hidden="true" />
      <div className="wrap hero-inner">
        <p className="mono hero-eyebrow reveal">{t.hero.eyebrow}</p>
        <p className="hero-intro reveal">{t.hero.intro}</p>

        <h1 className="hero-name reveal">
          <span className="hero-name-line">JOÃO</span>
          <span className="hero-name-line hero-name-line--2">PEDRO</span>
        </h1>

        <p className="hero-hints mono reveal" aria-hidden="true">
          <span className="hero-hint hero-hint--eng">API · DB · SYSTEM</span>
          <span className="hero-hint hero-hint--mid">PRODUCT</span>
          <span className="hero-hint hero-hint--int">AGENT · CONTEXT · TOOLS</span>
        </p>

        <div className="hero-poles reveal">
          <div className="hero-pole hero-pole--eng">
            <p className="hero-pole-title">
              {t.hero.poleEngA}
              <br />
              {t.hero.poleEngB}
            </p>
            <ul className="hero-micro mono">
              {t.hero.microEng.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>

          <div className="hero-lambda mono" aria-hidden="true">
            λ
          </div>

          <div className="hero-pole hero-pole--int">
            <p className="hero-pole-title">
              {t.hero.poleIntA}
              <br />
              {t.hero.poleIntB}
            </p>
            <ul className="hero-micro mono">
              {t.hero.microInt.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hero-balance reveal">
          <label className="mono" htmlFor="lambda-slider">
            {t.hero.balance}
          </label>
          <input
            id="lambda-slider"
            ref={slider}
            type="range"
            min={0}
            max={1000}
            defaultValue={500}
            onInput={(e) => setLambdaTarget(Number(e.currentTarget.value) / 1000)}
          />
        </div>

        <p className={`hero-icarus mono${icarus ? ' show' : ''}`} aria-hidden={!icarus}>
          {t.meta.icarus}
        </p>

        <div className="hero-foot reveal">
          <a
            className="hero-cta mono"
            href="#systems"
            data-cursor="↓"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            [ {t.hero.cta} ]
          </a>
          <span className="mono hero-utc">{profile.utc} · {profile.location.toUpperCase()}</span>
          <span className="hero-scroll mono" aria-hidden="true">
            {t.hero.scroll}
            <i />
          </span>
        </div>
      </div>
    </section>
  );
}
