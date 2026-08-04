import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { duration, ease, prefersReducedMotion } from '../../lib/motion';
import { useI18n } from '../../i18n';
import { profile } from '../../data/profile';
import { Seal } from '../../components/Seal';

const INTRO_KEY = 'jp:intro-seen';

/** Mobile gate opens vertically (top/bottom slabs) — a deliberate variant, not shrunk desktop. */
const isVertical = () => typeof matchMedia !== 'undefined' && matchMedia('(max-width: 760px)').matches;

const CHAMBER_COLORS: Record<string, string> = {
  xnamai: '#a98e5f',
  nitrus: '#4a63d8',
  signguard: '#4f8f8b',
  salesgame: '#b3703f',
};

/** Open-position transform for panel i, on the correct axis. */
const openPose = (i: number) =>
  isVertical()
    ? { xPercent: 0, yPercent: i === 0 ? -114 : 114, rotateX: i === 0 ? -9 : 9, rotateY: 0, z: -120 }
    : { yPercent: 0, xPercent: i === 0 ? -114 : 114, rotateY: i === 0 ? 9 : -9, rotateX: 0, z: -120 };

const closedPose = { xPercent: 0, yPercent: 0, rotateX: 0, rotateY: 0, z: 0 };

interface TransitionApi {
  /** Navigate with the stelae closing over the current scene and opening on the next. */
  go: (path: string) => void;
}

const Ctx = createContext<TransitionApi>({ go: () => undefined });
export const useTransition = () => useContext(Ctx);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const nav = useNavigate();
  const { t } = useI18n();
  const root = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const introTl = useRef<gsap.core.Timeline | null>(null);
  const [introRunning, setIntroRunning] = useState(() => {
    try {
      return !sessionStorage.getItem(INTRO_KEY);
    } catch {
      return true;
    }
  });

  const markSeen = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* storage unavailable */
    }
  };

  /* ---------- intro ---------- */
  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const q = gsap.utils.selector(el);
    const panels = q('.stela');
    const words = q('.stela-word');
    const seam = q('.stela-seam');
    const seal = q('.stela-seal');
    const lines = q('.stela-line');

    if (!introRunning) {
      gsap.set(el, { autoAlpha: 0, pointerEvents: 'none' });
      return;
    }

    document.documentElement.classList.add('intro-lock');
    gsap.set(el, { autoAlpha: 1, pointerEvents: 'auto' });

    const finish = () => {
      gsap.set(el, { autoAlpha: 0, pointerEvents: 'none' });
      document.documentElement.classList.remove('intro-lock');
      markSeen();
      setIntroRunning(false);
    };

    if (prefersReducedMotion()) {
      // same narrative, no physics: hold the stelae, then crossfade into the scene
      const tl = gsap.timeline({ onComplete: finish });
      tl.to(el, { autoAlpha: 0, duration: duration.normal, ease: 'none', delay: 1.1 });
      introTl.current = tl;
      return () => {
        tl.kill();
        document.documentElement.classList.remove('intro-lock');
      };
    }

    gsap.set(panels, closedPose);
    gsap.set(seam, { opacity: 0.25, scaleY: 0.4 });
    gsap.set(seal, { autoAlpha: 0, scale: 0.85 });
    gsap.set(lines, { scaleX: 0 });

    const tl = gsap.timeline({ onComplete: finish });

    // LOCK — the slabs breathe once under shifting light
    tl.addLabel('lock')
      .to(q('.stela-light'), { opacity: 0.5, duration: duration.slow, ease: ease.inOut }, 'lock')
      .to(panels, { scale: 1.006, duration: duration.slow, ease: ease.inOut }, 'lock');

    // TENSION — the slabs press toward the center; geometry aligns
    tl.addLabel('tension', '+=0.1')
      .to(
        panels,
        isVertical()
          ? { scale: 1, yPercent: (i: number) => (i === 0 ? 1.2 : -1.2), duration: 0.7, ease: ease.inOut }
          : { scale: 1, xPercent: (i: number) => (i === 0 ? 1.2 : -1.2), duration: 0.7, ease: ease.inOut },
        'tension',
      )
      .to(lines, { scaleX: 1, duration: 0.6, ease: ease.standard, stagger: 0.08 }, 'tension')
      .to(seam, { opacity: 1, scaleY: 1, duration: 0.7, ease: ease.inOut }, 'tension');

    // SEAL — one heartbeat of complete closure
    tl.addLabel('seal')
      .to(seal, { autoAlpha: 1, scale: 1, duration: 0.22, ease: ease.standard }, 'seal')
      .to(seal, { autoAlpha: 0, scale: 1.06, duration: 0.2, ease: ease.exit }, '+=0.12');

    // RELEASE — the slabs part with depth; we enter another space
    tl.addLabel('release')
      .to(seam, { opacity: 0, duration: 0.3, ease: 'none' }, 'release')
      .to(
        panels,
        {
          ...{},
          duration: duration.cinematic,
          ease: 'expo.inOut',
          xPercent: (i: number) => openPose(i).xPercent,
          yPercent: (i: number) => openPose(i).yPercent,
          rotateX: (i: number) => openPose(i).rotateX,
          rotateY: (i: number) => openPose(i).rotateY,
          z: -120,
        },
        'release',
      )
      .to(
        words,
        isVertical()
          ? { yPercent: (i: number) => (i === 0 ? -26 : 26), opacity: 0.3, duration: duration.cinematic, ease: 'expo.inOut' }
          : { xPercent: (i: number) => (i === 0 ? -26 : 26), opacity: 0.3, duration: duration.cinematic, ease: 'expo.inOut' },
        'release',
      );

    introTl.current = tl;

    // skip: pointer or key jumps straight to RELEASE
    const skip = () => {
      if (tl.progress() < 1 && tl.labels.release !== undefined && tl.time() < tl.labels.release) {
        tl.seek('release');
      }
    };
    el.addEventListener('pointerdown', skip);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') skip();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      tl.kill();
      el.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('intro-lock');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- route transitions ---------- */
  const go = useCallback(
    (path: string) => {
      const el = root.current;
      if (!el || busy.current) {
        nav(path);
        return;
      }
      if (prefersReducedMotion()) {
        busy.current = true;
        gsap.set(el, { autoAlpha: 0, pointerEvents: 'auto' });
        gsap.to(el, {
          autoAlpha: 1,
          duration: duration.fast,
          ease: 'none',
          onComplete: () => {
            nav(path);
            window.scrollTo(0, 0);
            gsap.to(el, {
              autoAlpha: 0,
              duration: duration.normal,
              ease: 'none',
              delay: 0.05,
              onComplete: () => {
                gsap.set(el, { pointerEvents: 'none' });
                busy.current = false;
              },
            });
          },
        });
        return;
      }

      busy.current = true;
      const q = gsap.utils.selector(el);
      const panels = q('.stela');
      const words = q('.stela-word');

      // contextual signature: the seam borrows the destination chamber's color
      const slug = /^\/work\/(\w+)/.exec(path)?.[1];
      el.style.setProperty('--seam-color', (slug && CHAMBER_COLORS[slug]) || '');

      gsap.set(el, { autoAlpha: 1, pointerEvents: 'auto' });
      gsap.set(words, { xPercent: 0, yPercent: 0, opacity: 0.18 });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(el, { autoAlpha: 0, pointerEvents: 'none' });
          busy.current = false;
        },
      });

      tl.fromTo(
        panels,
        {
          xPercent: (i: number) => openPose(i).xPercent,
          yPercent: (i: number) => openPose(i).yPercent,
          rotateX: (i: number) => openPose(i).rotateX,
          rotateY: (i: number) => openPose(i).rotateY,
          z: -120,
        },
        { ...closedPose, duration: 0.5, ease: ease.exit },
      )
        .add(() => {
          nav(path);
          window.scrollTo(0, 0);
        })
        .to({}, { duration: 0.12 })
        .to(panels, {
          xPercent: (i: number) => openPose(i).xPercent,
          yPercent: (i: number) => openPose(i).yPercent,
          rotateX: (i: number) => openPose(i).rotateX,
          rotateY: (i: number) => openPose(i).rotateY,
          z: -120,
          duration: 0.72,
          ease: 'expo.inOut',
        });
    },
    [nav],
  );

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div className="stelae" ref={root} aria-hidden={!introRunning}>
        <div className="stela stela--l">
          <div className="stela-light" />
          <span className="stela-word">JOÃO</span>
          <span className="stela-micro">{profile.utc} // BR</span>
          <span className="stela-line stela-line--a" />
        </div>
        <div className="stela stela--r">
          <div className="stela-light" />
          <span className="stela-word">PEDRO</span>
          <span className="stela-micro">SYSTEM // PORTFOLIO</span>
          <span className="stela-line stela-line--b" />
        </div>
        <div className="stela-seam" />
        <div className="stela-seal">
          <Seal size={54} />
        </div>
        {introRunning && (
          <button
            type="button"
            className="stela-skip mono"
            onClick={() => introTl.current?.seek('release')}
          >
            {t.meta.skipIntro} ↵
          </button>
        )}
      </div>
    </Ctx.Provider>
  );
}
