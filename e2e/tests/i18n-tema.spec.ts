import { test, expect } from './fixtures';
import { uniqueStudent, register, COURSE_ID, seedContentUrls } from './helpers';

test('idioma ES por defecto y EN persistente; tema claro/oscuro persistente', async ({ page }) => {
  await register(page, uniqueStudent('i18n'));
  const nav = page.locator('header');
  const html = page.locator('html');

  // ES por defecto
  await expect(nav.getByRole('link', { name: 'Cursos' })).toBeVisible();
  await nav.getByRole('button', { name: 'EN', exact: true }).click();
  await expect(nav.getByRole('link', { name: 'Courses' })).toBeVisible();
  await page.reload();
  await expect(nav.getByRole('link', { name: 'Courses' })).toBeVisible();
  await expect(html).toHaveAttribute('lang', 'en');

  // Tema
  await expect(html).not.toHaveClass(/\bdark\b/);
  await nav.getByTitle('Dark mode').click();
  await expect(html).toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(html).toHaveClass(/\bdark\b/);
  await nav.getByTitle('Light mode').click();
  await expect(html).not.toHaveClass(/\bdark\b/);

  // Vuelta a ES
  await nav.getByRole('button', { name: 'ES', exact: true }).click();
  await expect(nav.getByRole('link', { name: 'Cursos' })).toBeVisible();
});

test('pantalla pública (login) en ES por defecto y EN al elegirlo', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeVisible();
  await page.evaluate(() => localStorage.setItem('ux-lang', 'en'));
  await page.reload();
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
});

test('página de curso: visor y botones en ES/EN, tema claro/oscuro', async ({ page }) => {
  await register(page, uniqueStudent('visor'));
  await seedContentUrls();
  await page.goto(`/courses/${COURSE_ID}`);
  await page.getByRole('button', { name: 'Matricularme' }).click();
  await expect(page.getByText('¡Matriculado correctamente!')).toBeVisible();
  await expect(page.getByText('Avance del curso')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Marcar como visto' }).first()).toBeVisible();

  await page.locator('header').getByRole('button', { name: 'EN', exact: true }).click();
  await expect(page.getByText('Course progress')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Mark as viewed' }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Open', exact: true }).last().click();
  await expect(page.getByRole('link', { name: 'Open document' })).toBeVisible();

  const html = page.locator('html');
  await page.locator('header').getByTitle('Dark mode').click();
  await expect(html).toHaveClass(/\bdark\b/);
  await expect(page.getByText('Course progress')).toBeVisible();
  await page.locator('header').getByTitle('Light mode').click();
  await page.locator('header').getByRole('button', { name: 'ES', exact: true }).click();
});
