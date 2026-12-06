'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { Lang, TranslationKey, TranslationVars } from '@/lib/i18n';
import { translate } from '@/lib/i18n';

// ── Theme ─────────────────────────────────────────────────────────────────────

type Theme = 'light' | 'dark';

interface ThemeCtx {
  theme: Theme;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeCtx>({ theme: 'light', toggle: () => {} });

// ── Language ──────────────────────────────────────────────────────────────────

interface LangCtx {
  lang: Lang;
  toggle: () => void;
  t: (key: TranslationKey, vars?: TranslationVars) => string;
}

const LangContext = createContext<LangCtx>({
  lang: 'es',
  toggle: () => {},
  t: (k) => k,
});

// ── Provider combinado ────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [lang,  setLang]  = useState<Lang>('es');

  // Inicializar desde localStorage (una sola vez en el cliente). Sin tema guardado, sigue al sistema
  // y escucha sus cambios hasta que el usuario elija con el toggle.
  useEffect(() => {
    const savedLang = (localStorage.getItem('ux-lang') as Lang) ?? 'es';
    setLang(savedLang);

    const apply = (next: Theme) => {
      setTheme(next);
      document.documentElement.classList.toggle('dark', next === 'dark');
    };
    const saved = localStorage.getItem('ux-theme');
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (saved === 'dark' || saved === 'light') {
      apply(saved);
      return;
    }
    apply(mq.matches ? 'dark' : 'light');
    const onChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('ux-theme')) apply(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('ux-theme', next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      return next;
    });
  }, []);

  const toggleLang = useCallback(() => {
    setLang(prev => {
      const next = prev === 'es' ? 'en' : 'es';
      localStorage.setItem('ux-lang', next);
      document.documentElement.lang = next;
      return next;
    });
  }, []);

  const t = useCallback(
    (key: TranslationKey, vars?: TranslationVars) => translate(lang, key, vars),
    [lang],
  );

  return (
    <ThemeContext.Provider value={{ theme, toggle: toggleTheme }}>
      <LangContext.Provider value={{ lang, toggle: toggleLang, t }}>
        {children}
      </LangContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useTheme() { return useContext(ThemeContext); }
export function useLang()  { return useContext(LangContext);  }
