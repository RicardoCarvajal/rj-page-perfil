import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { DICT, type Key, type Lang } from './content';

type Ctx = { lang: Lang; t: (k: Key) => string; toggle: () => void; switched: boolean };
const LangCtx = createContext<Ctx | null>(null);

/* ?lang=, then the visitor's last choice, then the browser */
function pick(): Lang {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'es') return q;
  try {
    const s = localStorage.getItem('lang');
    if (s === 'en' || s === 'es') return s;
  } catch { /* private mode */ }
  return /^es\b/i.test(navigator.language || 'es') ? 'es' : 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(pick);
  // false until the visitor switches once: the first paint never animates its words
  const switched = useRef(false);

  useEffect(() => {
    const d = DICT[lang];
    document.documentElement.lang = lang;
    document.title = d.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', d.description);
  }, [lang]);

  const toggle = useCallback(() => {
    switched.current = true;
    setLang((l) => {
      const next: Lang = l === 'es' ? 'en' : 'es';
      try { localStorage.setItem('lang', next); } catch { /* private mode */ }
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(() => ({
    lang,
    t: (k) => DICT[lang][k],
    toggle,
    switched: switched.current,
  }), [lang, toggle]);

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const c = useContext(LangCtx);
  if (!c) throw new Error('useLang outside LangProvider');
  return c;
}
