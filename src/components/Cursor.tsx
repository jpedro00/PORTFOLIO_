import { useEffect, useRef } from 'react';
import { onFrame } from '../features/lambda/lambda';
import { finePointer, prefersReducedMotion } from '../lib/motion';

/**
 * Custom cursor — desktop, fine pointers only. Rides the global λ frame
 * loop (no extra RAF). Geometry interpolates with λ: square brackets at
 * the engineering pole, a circle at the intelligence pole.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!finePointer() || prefersReducedMotion()) return;
    const el = dot.current;
    const lab = label.current;
    if (!el || !lab) return;

    document.documentElement.classList.add('has-cursor');
    const pos = { x: innerWidth / 2, y: innerHeight / 2, cx: innerWidth / 2, cy: innerHeight / 2 };
    let text = '';
    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        el.style.opacity = '1';
      }
      const target = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]');
      const next = target?.dataset.cursor ?? '';
      if (next !== text) {
        text = next;
        lab.textContent = text;
        el.classList.toggle('is-big', !!text);
      }
    };
    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    const off = onFrame((lambda) => {
      pos.cx += (pos.x - pos.cx) * 0.22;
      pos.cy += (pos.y - pos.cy) * 0.22;
      el.style.transform = `translate3d(${pos.cx}px, ${pos.cy}px, 0) translate(-50%,-50%)`;
      // geometry follows λ: 3px (bracketish) → full round
      el.style.borderRadius = `${3 + lambda * 14}px`;
    });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      off();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);

  return (
    <div className="cursor" ref={dot} aria-hidden="true">
      <span className="cursor-label" ref={label} />
    </div>
  );
}
