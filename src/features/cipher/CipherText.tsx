import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../lib/motion';
import { resolveGlyphs } from './cipher';

gsap.registerPlugin(ScrollTrigger);

export function CipherText({ text, seed = 0, className = '' }: { text: string; seed?: number; className?: string }) {
  const host = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const element = host.current;
    if (!element || prefersReducedMotion()) {
      setDisplay(text);
      return;
    }
    const trigger = ScrollTrigger.create({
      trigger: element,
      start: 'top 92%',
      end: 'bottom 38%',
      scrub: true,
      onUpdate: ({ progress }) => setDisplay(resolveGlyphs(text, progress, seed)),
      onRefresh: ({ progress }) => setDisplay(resolveGlyphs(text, progress, seed)),
    });
    setDisplay(resolveGlyphs(text, trigger.progress, seed));
    document.fonts?.ready.then(() => trigger.refresh());
    return () => trigger.kill();
  }, [seed, text]);

  return (
    <span ref={host} className={`cipher ${className}`.trim()}>
      <span className="cipher-semantic">{text}</span>
      <span className="cipher-ornament" aria-hidden="true">{display}</span>
    </span>
  );
}
