import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { en } from './en';
import { pt } from './pt';
import { en2 } from './en-phase2';
import { pt2 } from './pt-phase2';

const EN = { ...en, ...en2 };
const PT = { ...pt, ...pt2 };
export type Dict = typeof EN;

export type Lang = 'en' | 'pt';
const KEY = 'jp:lang';

interface I18n {
  lang: Lang;
  t: Dict;
  toggle: () => void;
}

const Ctx = createContext<I18n | null>(null);

function initial(): Lang {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === 'pt' || stored === 'en') return stored;
  } catch {
    /* storage unavailable */
  }
  return 'en'; // English is the primary experience
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initial);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'pt' : 'en')), []);

  const value = useMemo<I18n>(() => ({ lang, t: lang === 'en' ? EN : PT, toggle }), [lang, toggle]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n(): I18n {
  const v = useContext(Ctx);
  if (!v) throw new Error('useI18n outside I18nProvider');
  return v;
}
