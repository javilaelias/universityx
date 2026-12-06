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

test.describe('navegador en inglés', () => {
  test.use({ locale: 'en-US' });

  test('default ES con localStorage vacío aunque el navegador esté en inglés', async ({ page }) => {
    await page.goto('/login');
    await page.evaluate(() => localStorage.removeItem('ux-lang'));
    await page.reload();
    await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeVisible();
  });
});

test('páginas del alumno (catálogo, perfil, soporte, ticket, campana) en ES/EN sin recarga', async ({ page }) => {
  await register(page, uniqueStudent('ux3'));
  const header = page.locator('header');
  const html = page.locator('html');

  // Catálogo
  await page.goto('/courses');
  await expect(page.getByRole('heading', { name: 'Catálogo de cursos' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Básico' })).toBeVisible();
  await header.getByRole('button', { name: 'EN', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Course catalog' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Beginner' })).toBeVisible();
  await expect(page.getByPlaceholder('Search courses…')).toBeVisible();

  // Campana de notificaciones
  await header.getByRole('button', { name: 'Notifications' }).click();
  await expect(page.getByText('No notifications').or(page.getByText('Mark all read'))).toBeVisible();
  await header.getByRole('button', { name: 'Notifications' }).click();

  // Perfil (EN persistente tras navegar)
  await page.goto('/profile');
  await expect(page.getByRole('heading', { name: 'My profile' })).toBeVisible();
  await expect(page.getByText('Microcredentials')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Claim credentials' })).toBeVisible();

  // Soporte: crear ticket en EN y abrir el detalle
  await page.goto('/tickets');
  await expect(page.getByRole('heading', { name: 'Support' })).toBeVisible();
  await page.getByRole('button', { name: 'New ticket' }).first().click();
  await expect(page.getByRole('heading', { name: 'New support ticket' })).toBeVisible();
  await page.getByLabel('Subject').fill('Prueba UX3 i18n');
  await page.getByLabel('Detailed description').fill('Descripción de prueba para el ticket de i18n.');
  await page.getByRole('button', { name: 'Create ticket' }).click();
  await page.getByRole('link', { name: /Prueba UX3 i18n/ }).click();
  await expect(page.getByRole('button', { name: 'Back to support' })).toBeVisible();
  await expect(page.getByText('No replies yet. Our team will answer soon.')).toBeVisible();

  // Tema oscuro y vuelta a ES sin recarga
  await header.getByTitle('Dark mode').click();
  await expect(html).toHaveClass(/\bdark\b/);
  await header.getByRole('button', { name: 'ES', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Volver a soporte' })).toBeVisible();
  await expect(page.getByText('Aún no hay respuestas. Nuestro equipo te responderá pronto.')).toBeVisible();
  await header.getByTitle('Modo claro').click();
  await expect(html).not.toHaveClass(/\bdark\b/);
});
