import { test, expect } from './fixtures';
import {
  COURSE_ID, COURSE_TITLE, QUIZ_ID, QUIZ_ANSWERS, seedContentUrls,
  uniqueStudent, register, login, logout, privacyConsentVersions,
} from './helpers';
import { audit } from './a11y';
import { PRIVACY_NOTICE_VERSION } from '../../web/src/lib/privacy';

test('login → matrícula → contenido → quiz → certificado → verificación pública', async ({ page, browser }) => {
  const s = uniqueStudent('flujo');

  // Registro + login con la cuenta nueva
  await register(page, s);
  // Consentimiento demostrable: una constancia con la versión vigente del aviso.
  expect(await privacyConsentVersions(s.email)).toEqual([PRIVACY_NOTICE_VERSION]);
  await logout(page);
  await login(page, s.email, s.password);
  await expect(page).toHaveURL(/\/dashboard/);

  // Catálogo → curso → matrícula
  await page.goto('/courses');
  await page.getByText(COURSE_TITLE).first().click();
  await expect(page).toHaveURL(new RegExp(`/courses/${COURSE_ID}`));
  await page.getByRole('button', { name: 'Matricularme' }).click();
  await expect(page.getByText('¡Matriculado correctamente!')).toBeVisible();

  // Contenido visible y desbloqueado: cada ítem se marca visto desde la UI (sin llamar /api/progress a mano).
  await seedContentUrls();
  await page.reload();
  await expect(page.getByText('¿Qué es una base de datos?')).toBeVisible();
  await expect(page.getByText('Guía de referencia SQL')).toBeVisible();
  await expect(page.getByTestId('course-progress-pct')).toHaveText('0%');
  const doc = page.locator('li', { hasText: 'Guía de referencia SQL' });
  await doc.getByRole('button', { name: 'Abrir', exact: true }).click();
  const docLink = doc.getByRole('link', { name: 'Abrir documento' });
  await expect(docLink).toHaveAttribute('href', 'https://example.com/guia-sql.pdf');
  await expect(docLink).toHaveAttribute('target', '_blank');
  await expect(docLink).toHaveAttribute('rel', 'noopener noreferrer');
  const video = page.locator('li', { hasText: '¿Qué es una base de datos?' });
  await video.getByRole('button', { name: 'Abrir', exact: true }).click();
  await expect(video.locator('video')).toBeVisible();
  for (const row of [video, doc]) {
    await row.getByRole('button', { name: 'Marcar como visto' }).click();
    await expect(row.getByText('Visto', { exact: true })).toBeVisible();
  }
  await expect(page.getByTestId('course-progress-pct')).not.toHaveText('0%');
  // El quiz no se puede dar por visto: solo cuenta aprobándolo
  const quizShortcut = await page.request.post('/api/progress', { data: { contentItemId: QUIZ_ID, completed: true } });
  expect(quizShortcut.status()).toBe(422);

  // Quiz aprobado
  await page.getByRole('link', { name: /Quiz: Conceptos básicos/ }).click();
  await expect(page).toHaveURL(new RegExp(`/quiz/${QUIZ_ID}`));
  for (const [i, answer] of QUIZ_ANSWERS.entries()) {
    await page.locator('label', { hasText: answer }).first().click();
    if (i < QUIZ_ANSWERS.length - 1) await page.getByRole('button', { name: /Siguiente/ }).click();
  }
  await page.getByRole('button', { name: /^Finalizar/ }).click();
  await page.getByRole('button', { name: 'Enviar', exact: true }).click();
  await expect(page.getByText('¡Aprobado!')).toBeVisible();

  // Vuelve al curso: avance al 100 % y aviso de certificado
  await page.goto(`/courses/${COURSE_ID}`);
  await expect(page.getByTestId('course-progress-pct')).toHaveText('100%');
  await expect(page.getByTestId('course-complete')).toBeVisible();

  // Certificado: el perfil emite la credencial del curso al 100 %
  await page.goto('/profile');
  await page.getByRole('button', { name: 'Reclamar credenciales' }).click();
  await expect(page.getByText('¡Credencial emitida!', { exact: false })).toBeVisible();
  const verifyLink = page.locator('a[href^="/verify/"]').first();
  await expect(verifyLink).toBeVisible();
  const href = (await verifyLink.getAttribute('href'))!;

  // PDF del certificado
  const pdf = await page.request.get(`/api/credentials/${href.split('/').pop()}/pdf`);
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()['content-type']).toContain('application/pdf');

  // Verificación pública, sin sesión
  const anon = await browser.newContext();
  const pub = await anon.newPage();
  await pub.goto(href);
  await expect(pub.getByText('Credencial verificada')).toBeVisible();
  await expect(pub.getByText(s.name)).toBeVisible();
  await expect(pub.getByText(COURSE_TITLE).first()).toBeVisible();
  await audit(pub, '/verify/[id] claro');
  const dark = await browser.newContext({ colorScheme: 'dark' });
  const pubDark = await dark.newPage();
  await pubDark.goto(href, { waitUntil: 'networkidle' });
  await expect(pubDark.getByText('Credencial verificada')).toBeVisible();
  await audit(pubDark, '/verify/[id] oscuro');
  await dark.close();
  await pub.goto('/verify/00000000-0000-0000-0000-000000000000');
  await expect(pub.getByText('Credencial no encontrada')).toBeVisible();
  await anon.close();
});
