import { useEffect } from 'react';

/** After `ms` without input the system dims: html.is-idle. Any input wakes it. */
export function useIdle(ms = 30000) {
  useEffect(() => {
    let timer: number;
    const idle = () => document.documentElement.classList.add('is-idle');
    const wake = () => {
      document.documentElement.classList.remove('is-idle');
      window.clearTimeout(timer);
      timer = window.setTimeout(idle, ms);
    };
    const evts = ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
    evts.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    wake();
    return () => {
      window.clearTimeout(timer);
      evts.forEach((e) => window.removeEventListener(e, wake));
      document.documentElement.classList.remove('is-idle');
    };
  }, [ms]);
}
