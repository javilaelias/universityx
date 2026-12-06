// Inline script executed before hydration to apply saved theme/lang without flash.
// Must be a Server Component (no 'use client') so it renders in the initial HTML.
// Sin `ux-theme` guardado, el tema sigue a prefers-color-scheme; si está guardado, prevalece.
export function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `try{var t=localStorage.getItem('ux-theme');var l=localStorage.getItem('ux-lang');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');if(l)document.documentElement.lang=l;}catch(_){}`,
      }}
    />
  );
}
