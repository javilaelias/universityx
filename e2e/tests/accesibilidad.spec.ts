import { test, expect } from './fixtures';
import { COURSE_ID, QUIZ_ID, QUIZ_ANSWERS, register, seedContentUrls, uniqueStudent } from './helpers';
import { audit, auditDesktopAndMobile } from './a11y';

// EQ-20261224-2: WCAG 2.2 AA en el recorrido del estudiante (login, registro, visor, quiz y su resultado).
// `/verify/[id]` con una credencial real se audita en flujo-critico.spec.ts, que es donde se emite.

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`tema ${scheme}`, () => {
    test.use({ colorScheme: scheme });

    test(`páginas públicas sin violaciones graves (${scheme})`, async ({ page }) => {
      for (const path of ['/login', '/register', '/verify/00000000-0000-0000-0000-000000000000']) {
        await page.goto(path, { waitUntil: 'networkidle' });
        await audit(page, `${path} ${scheme}`);
      }
    });

    test(`visor del curso y quiz sin violaciones graves (${scheme})`, async ({ page }) => {
      await register(page, uniqueStudent('a11y'));
      await seedContentUrls();
      await page.goto(`/courses/${COURSE_ID}`, { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'Matricularme' }).click();
      await expect(page.getByText('¡Matriculado correctamente!')).toBeVisible();
      await page.reload({ waitUntil: 'networkidle' });
      const doc = page.locator('li', { hasText: 'Guía de referencia SQL' });
      await doc.getByRole('button', { name: 'Abrir', exact: true }).click();
      await expect(doc.getByRole('link', { name: 'Abrir documento' })).toBeVisible();
      await auditDesktopAndMobile(page, `curso/visor ${scheme}`);

      await page.goto(`/courses/${COURSE_ID}/quiz/${QUIZ_ID}`, { waitUntil: 'networkidle' });
      await expect(page.getByRole('group').first()).toBeVisible();
      await auditDesktopAndMobile(page, `quiz ${scheme}`);

      // Resultado del quiz (aprobado)
      for (const [i, answer] of QUIZ_ANSWERS.entries()) {
        await page.locator('label', { hasText: answer }).first().click();
        if (i < QUIZ_ANSWERS.length - 1) await page.getByRole('button', { name: /Siguiente/ }).click();
      }
      await page.getByRole('button', { name: /^Finalizar/ }).click();
      await page.getByRole('button', { name: 'Enviar', exact: true }).click();
      await expect(page.getByText('¡Aprobado!')).toBeVisible();
      await auditDesktopAndMobile(page, `quiz resultado ${scheme}`);
    });
  });
}

// 3.3.8 Autenticación accesible: pegar la contraseña y dejar que el gestor la complete.
test('login y registro aceptan pegar la contraseña y declaran autocomplete', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/login', { waitUntil: 'networkidle' });
  await expect(page.getByLabel('Correo electrónico')).toHaveAttribute('autocomplete', 'email');
  const pw = page.getByLabel('Contraseña', { exact: true });
  await expect(pw).toHaveAttribute('autocomplete', 'current-password');
  await page.evaluate(() => navigator.clipboard.writeText('Pegada123!'));
  await pw.focus();
  await page.keyboard.press('ControlOrMeta+V');
  await expect(pw).toHaveValue('Pegada123!');

  await page.goto('/register', { waitUntil: 'networkidle' });
  for (const field of await page.locator('input[type="password"]').all()) {
    await expect(field).toHaveAttribute('autocomplete', 'new-password');
  }
});

// 2.4.7 / 2.4.11: las opciones del quiz (radio oculto) muestran foco y no quedan bajo el Navbar fijo.
test('foco por teclado visible y no tapado por el Navbar en el quiz', async ({ page }) => {
  await register(page, uniqueStudent('a11yfoco'));
  await page.goto(`/courses/${COURSE_ID}`, { waitUntil: 'networkidle' });
  const enroll = page.getByRole('button', { name: 'Matricularme' });
  if (await enroll.isVisible()) {
    await enroll.click();
    await expect(page.getByText('¡Matriculado correctamente!')).toBeVisible();
  }
  await page.setViewportSize({ width: 1280, height: 420 });
  await page.goto(`/courses/${COURSE_ID}/quiz/${QUIZ_ID}`, { waitUntil: 'networkidle' });
  const radio = page.locator('input[type="radio"]').first();
  await radio.focus();
  await page.keyboard.press('ArrowDown'); // foco por teclado → :focus-visible
  const focused = page.locator('input[type="radio"]:focus');
  const label = page.locator('label', { has: focused });
  await expect(label).toHaveCSS('box-shadow', /rgb/);
  const header = await page.locator('header').first().boundingBox();
  const box = await label.boundingBox();
  expect(header && box && box.y >= header.y + header.height - 1).toBeTruthy();
});
