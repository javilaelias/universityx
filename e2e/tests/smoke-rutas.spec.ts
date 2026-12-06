import { test, expect } from './fixtures';
import { ADMIN, COURSE_ID, QUIZ_ID, login } from './helpers';

// UX10: smoke de las 19 rutas de web/src/app en ES/EN × claro/oscuro, con reduce-motion.
// Por ruta: sin 5xx ni error de JS, idioma y tema aplicados, y transiciones anuladas.
// Rutas con id inexistente (ticket, verify) validan su estado vacío/no encontrado.

const MISSING = '00000000-0000-0000-0000-00000000dead';

const PUBLIC = ['/', '/login', '/register', '/forgot-password', '/reset-password', '/sso-complete',
  '/offline', `/verify/${MISSING}`];
const PRIVATE = ['/dashboard', '/courses', `/courses/${COURSE_ID}`, `/courses/${COURSE_ID}/quiz/${QUIZ_ID}`,
  '/profile', '/tickets', `/tickets/${MISSING}`, '/instructor', '/instructor/courses/new',
  `/instructor/courses/${COURSE_ID}/edit`, '/admin'];

test.use({ reducedMotion: 'reduce' });

for (const lang of ['es', 'en'] as const) {
  for (const theme of ['light', 'dark'] as const) {
    test(`19 rutas en ${lang} / ${theme} con reduce-motion`, async ({ page }) => {
      test.setTimeout(240_000);
      expect(PUBLIC.length + PRIVATE.length).toBe(19);

      await page.addInitScript(([l, t]) => {
        localStorage.setItem('ux-lang', l);
        localStorage.setItem('ux-theme', t);
      }, [lang, theme]);
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.message}`));

      const check = async (path: string) => {
        const res = await page.goto(path, { waitUntil: 'networkidle' });
        expect(res?.status() ?? 0, path).toBeLessThan(500);
        await expect(page.getByText('Application error'), path).toHaveCount(0);
        const html = page.locator('html');
        await expect(html, path).toHaveAttribute('lang', lang);
        if (theme === 'dark') await expect(html, path).toHaveClass(/\bdark\b/);
        else await expect(html, path).not.toHaveClass(/\bdark\b/);
        const transition = await page.evaluate(() => getComputedStyle(document.body).transitionDuration);
        expect(parseFloat(transition), `${path} transition`).toBeLessThan(0.001);
      };

      for (const p of PUBLIC) await check(p);
      await login(page, ADMIN.email, ADMIN.password);
      await expect(page).toHaveURL(/\/dashboard/);
      for (const p of PRIVATE) await check(p);

      expect(errors, errors.join('\n')).toEqual([]);
    });
  }
}
