import { useEffect, useRef } from 'react';
import { onFrame } from '../features/lambda/lambda';
import { shouldUseCustomCursor } from '../features/cursor/cursorPolicy';

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const center = dot.current;
    const halo = ring.current;
    const lab = label.current;
    if (!center || !halo || !lab) return;

    const fine = matchMedia('(pointer: fine)');
    const hover = matchMedia('(hover: hover)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const pos = { x: innerWidth / 2, y: innerHeight / 2, rx: innerWidth / 2, ry: innerHeight / 2 };
    let pointerType = 'mouse';
    let inside = false;
    let previousNow = performance.now();

    const sync = () => {
      const active = inside && shouldUseCustomCursor({ fine: fine.matches, hover: hover.matches, reducedMotion: reduced.matches, focused: document.hasFocus(), pointerType });
      document.documentElement.classList.toggle('has-cursor', active);
      center.style.opacity = active ? '1' : '0';
      halo.style.opacity = active ? '1' : '0';
    };
    const move = (event: PointerEvent) => {
      pointerType = event.pointerType;
      inside = true;
      pos.x = event.clientX;
      pos.y = event.clientY;
      center.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      const target = (event.target as HTMLElement).closest<HTMLElement>('[data-cursor]');
      lab.textContent = target?.dataset.cursor ?? '';
      halo.classList.toggle('is-big', Boolean(target));
      sync();
    };
    const hide = () => { inside = false; sync(); };
    const show = () => sync();
    const media = () => sync();
    const off = onFrame((lambda, now) => {
      const dt = now - previousNow;
      previousNow = now;
      const factor = 1 - Math.exp(-Math.max(dt, 1) / 48);
      pos.rx += (pos.x - pos.rx) * factor;
      pos.ry += (pos.y - pos.ry) * factor;
      halo.style.transform = `translate3d(${pos.rx}px, ${pos.ry}px, 0) translate(-50%, -50%)`;
      halo.style.borderRadius = `${3 + lambda * 18}px`;
    });

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    window.addEventListener('focus', show);
    [fine, hover, reduced].forEach((query) => query.addEventListener('change', media));
    return () => {
      off();
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      window.removeEventListener('focus', show);
      [fine, hover, reduced].forEach((query) => query.removeEventListener('change', media));
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
      <div className="cursor" ref={ring} aria-hidden="true"><span className="cursor-label" ref={label} /></div>
    </>
  );
}
