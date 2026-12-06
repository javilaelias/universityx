import { test, expect } from './fixtures';

// UX5: tema por sistema (sin preferencia), toggle que prevalece y reduce-motion.
// Páginas públicas: no hace falta sesión ni backend.

const controls = (page: import('@playwright/test').Page) =>
  page.getByRole('group', { name: /Idioma y tema|Language and theme/ });

for (const scheme of ['dark', 'light'] as const) {
  test.describe(`sistema ${scheme}`, () => {
    test.use({ colorScheme: scheme });

    test(`sin preferencia guardada sigue al sistema (${scheme})`, async ({ page }) => {
      await page.goto('/login');
      await page.evaluate(() => localStorage.removeItem('ux-theme'));
      await page.reload({ waitUntil: 'networkidle' });
      const html = page.locator('html');
      if (scheme === 'dark') await expect(html).toHaveClass(/\bdark\b/);
      else await expect(html).not.toHaveClass(/\bdark\b/);
    });
  });
}

test.describe('toggle prevalece', () => {
  test.use({ colorScheme: 'dark' });

  test('con sistema oscuro, elegir claro prevalece tras recargar y sin parpadeo', async ({ page }) => {
    await page.goto('/login', { waitUntil: 'networkidle' });
    await page.evaluate(() => localStorage.removeItem('ux-theme'));
    await page.reload({ waitUntil: 'networkidle' });
    const html = page.locator('html');
    await expect(html).toHaveClass(/\bdark\b/);
    await controls(page).getByTitle(/Modo claro|Light mode/).click();
    await expect(html).not.toHaveClass(/\bdark\b/);

    // Registrar si <html> recibe "dark" en algún momento de la carga (parpadeo).
    await page.addInitScript(() => {
      (window as unknown as { __darkSeen: boolean }).__darkSeen = false;
      new MutationObserver(() => {
        if (document.documentElement.classList.contains('dark')) {
          (window as unknown as { __darkSeen: boolean }).__darkSeen = true;
        }
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    });
    await page.reload({ waitUntil: 'networkidle' });
    await expect(html).not.toHaveClass(/\bdark\b/);
    expect(await page.evaluate(() => (window as unknown as { __darkSeen: boolean }).__darkSeen)).toBe(false);
    await page.evaluate(() => localStorage.removeItem('ux-theme'));
  });
});

test.describe('reduce-motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('sin desplazamiento ni escala: botones y animaciones anuladas', async ({ page }) => {
    await page.goto('/login', { waitUntil: 'networkidle' });
    const btn = page.getByRole('button', { name: /Iniciar sesión|Sign in/ });
    const style = await btn.evaluate(el => {
      const cs = getComputedStyle(el);
      return { dur: parseFloat(cs.transitionDuration) };
    });
    expect(style.dur).toBeLessThan(0.001);
    // Una clase de entrada (modal) no anima con reduce-motion.
    const anim = await page.evaluate(() => {
      const el = document.createElement('div');
      el.className = 'ux-panel-in';
      document.body.appendChild(el);
      const d = parseFloat(getComputedStyle(el).animationDuration);
      el.remove();
      return d;
    });
    expect(anim).toBeLessThan(0.001);
  });
});
