'use client';

import { Moon, Sun } from 'lucide-react';
import { useLang, useTheme } from '@/contexts/app-context';

// Idioma y tema en las páginas sin sesión (sin Navbar). Mismos botones y títulos que el Navbar,
// siempre arriba a la derecha.
export default function PublicControls() {
  const { theme, toggle: toggleTheme } = useTheme();
  const { t, toggle: toggleLang, lang } = useLang();

  return (
    <div
      role="group"
      aria-label={t('public.controls')}
      className="fixed right-4 top-4 z-50 flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-1 text-[var(--text)] shadow-sm backdrop-blur"
    >
      <button
        type="button"
        onClick={toggleLang}
        title={t('nav.lang')}
        className="btn-ghost px-2.5 py-2 text-xs font-semibold tracking-wider"
      >
        {lang === 'es' ? 'EN' : 'ES'}
      </button>
      <button
        type="button"
        onClick={toggleTheme}
        title={theme === 'dark' ? t('nav.theme.light') : t('nav.theme.dark')}
        aria-label={theme === 'dark' ? t('nav.theme.light') : t('nav.theme.dark')}
        className="btn-ghost px-2.5 py-2"
      >
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </div>
  );
}
