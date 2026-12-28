import { randomBytes } from 'node:crypto';
import { Client } from 'pg';
import { test, expect } from './fixtures';
import { uniqueStudent, register } from './helpers';

// CP3: malla de carreras (ES/EN × claro/oscuro, los tres estados) y visor de body_markdown.
// Siembra una carrera propia con slug único (la caché Redis del detalle es por slug) y la borra al final.
// Requiere la migración 014: correr en la pila aislada (receta uxcero de docs/06-despliegue.md).

const tag = `${Date.now()}${randomBytes(2).toString('hex')}`;
const SLUG = `e2e-carrera-${tag}`;
const PROGRAM = `Carrera E2E ${tag}`;
const C = {
  available: `Curso disponible ${tag}`,
  in_review: `Curso en revisión ${tag}`,
  coming:    `Curso próximo ${tag}`,
};
const MARKDOWN = '## Lectura de prueba\n\n- punto uno\n- punto dos\n\n<script>window.__xss = 1</script>\n\n[enlace](javascript:alert(1))';

let availableId = '';

function db() {
  return new Client({
    connectionString: process.env.E2E_DATABASE_URL
      ?? 'postgresql://ux_admin:ux_dev_pass_2024@localhost:5436/universidadx',
  });
}

test.beforeAll(async () => {
  const c = db();
  await c.connect();
  try {
    await c.query('BEGIN');
    const course = async (title: string, published: boolean, withModule: boolean) => {
      const { rows } = await c.query(
        `INSERT INTO courses (title, slug, is_published) VALUES ($1, $2, $3) RETURNING id`,
        [title, `${SLUG}-${randomBytes(3).toString('hex')}`, published],
      );
      const id: string = rows[0].id;
      if (withModule) {
        const m = await c.query(`INSERT INTO modules (course_id, title, position) VALUES ($1, 'Semana 1', 1) RETURNING id`, [id]);
        await c.query(
          `INSERT INTO content_items (module_id, type, title, position, body_markdown) VALUES ($1, 'document', 'Lectura', 1, $2)`,
          [m.rows[0].id, MARKDOWN],
        );
      }
      return id;
    };
    availableId = await course(C.available, true, true);
    const inReview = await course(C.in_review, false, true);
    const coming   = await course(C.coming, false, false);
    const p = await c.query(
      `INSERT INTO programs (slug, name, description, certificate_title, terms, is_published)
       VALUES ($1, $2, 'Carrera sembrada por la E2E', 'Certificado de Programa E2E', 3, true) RETURNING id`,
      [SLUG, PROGRAM],
    );
    const link = `INSERT INTO program_courses (program_id, course_id, term, credits, area, position) VALUES ($1, $2, $3, $4, $5, $6)`;
    await c.query(link, [p.rows[0].id, availableId, 1, 4, 'general', 1]);
    await c.query(link, [p.rows[0].id, inReview,    1, 3, 'base',    2]);
    await c.query(link, [p.rows[0].id, coming,      2, 5, 'specialty', 1]);
    await c.query('COMMIT');
  } catch (e) {
    await c.query('ROLLBACK');
    throw e;
  } finally {
    await c.end();
  }
});

test.afterAll(async () => {
  const c = db();
  await c.connect();
  try {
    await c.query(`DELETE FROM programs WHERE slug = $1`, [SLUG]);
    await c.query(`DELETE FROM courses WHERE slug LIKE $1`, [`${SLUG}-%`]);
  } finally {
    await c.end();
  }
});

async function enroll(email: string, courseId: string) {
  const c = db();
  await c.connect();
  try {
    await c.query(`INSERT INTO enrollments (user_id, course_id) SELECT id, $2 FROM users WHERE email = $1`, [email, courseId]);
  } finally {
    await c.end();
  }
}

test('malla ES/EN × claro/oscuro con los tres estados; solo el disponible enlaza', async ({ page }) => {
  await register(page, uniqueStudent('carreras'));
  const nav = page.locator('header');
  const html = page.locator('html');

  await nav.getByRole('link', { name: 'Carreras' }).click();
  await expect(page.getByRole('heading', { name: 'Carreras', level: 1 })).toBeVisible();

  await page.goto(`/programs/${SLUG}`);
  const row = (title: string) => page.locator('li', { hasText: title });

  for (const lang of ['es', 'en'] as const) {
    const L = lang === 'es'
      ? { avail: 'Disponible', review: 'En revisión', soon: 'Próximamente', term3: 'Ciclo 3', empty: 'Sin cursos en este ciclo.', credits: '4 créditos', dark: 'Modo oscuro', light: 'Modo claro' }
      : { avail: 'Available', review: 'In review', soon: 'Coming soon', term3: 'Term 3', empty: 'No courses in this term.', credits: '4 credits', dark: 'Dark mode', light: 'Light mode' };

    for (const theme of ['light', 'dark'] as const) {
      if (theme === 'dark') await nav.getByTitle(L.dark).click();
      if (theme === 'dark') await expect(html).toHaveClass(/\bdark\b/);
      else await expect(html).not.toHaveClass(/\bdark\b/);

      await expect(page.getByRole('heading', { name: PROGRAM })).toBeVisible();
      await expect(row(C.available)).toContainText(L.avail);
      await expect(row(C.available)).toContainText(L.credits);
      await expect(row(C.in_review)).toContainText(L.review);
      await expect(row(C.coming)).toContainText(L.soon);
      await expect(page.getByRole('heading', { name: L.term3 })).toBeVisible();
      await expect(page.getByText(L.empty)).toBeVisible();
    }
    await nav.getByTitle(L.light).click();
    await expect(html).not.toHaveClass(/\bdark\b/);
    if (lang === 'es') await nav.getByRole('button', { name: 'EN', exact: true }).click();
  }
  await nav.getByRole('button', { name: 'ES', exact: true }).click();

  // Solo `available` enlaza; los otros dos no exponen ningún enlace (ni id).
  await expect(row(C.in_review).getByRole('link')).toHaveCount(0);
  await expect(row(C.coming).getByRole('link')).toHaveCount(0);
  await row(C.available).getByRole('link').click();
  await expect(page).toHaveURL(new RegExp(`/courses/${availableId}$`));
});

test('carrera inexistente muestra «Carrera no encontrada»', async ({ page }) => {
  await register(page, uniqueStudent('carreras404'));
  await page.goto(`/programs/no-existe-${tag}`);
  await expect(page.getByRole('heading', { name: 'Carrera no encontrada' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Volver a carreras' })).toBeVisible();
});

test('visor: body_markdown con formato y sin HTML crudo', async ({ page }) => {
  const s = uniqueStudent('visor-md');
  await register(page, s);
  await enroll(s.email, availableId);
  await page.goto(`/courses/${availableId}`, { waitUntil: 'networkidle' });
  // El primer módulo (<details>) ya viene abierto.
  await page.getByRole('button', { name: 'Abrir', exact: true }).click();

  const md = page.locator('.ux-md');
  await expect(md.getByRole('heading', { name: 'Lectura de prueba', level: 2 })).toBeVisible();
  await expect(md.locator('li')).toHaveCount(2);
  await expect(md.locator('script')).toHaveCount(0);
  expect(await page.evaluate(() => (window as unknown as { __xss?: number }).__xss)).toBeUndefined();
  const href = await md.getByRole('link', { name: 'enlace' }).getAttribute('href').catch(() => null);
  expect(href ?? '').not.toMatch(/^javascript:/i);
});

test.describe('reduce-motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('la malla aparece sin animación', async ({ page }) => {
    await register(page, uniqueStudent('carreras-rm'));
    await page.goto(`/programs/${SLUG}`);
    await expect(page.getByRole('heading', { name: PROGRAM })).toBeVisible();
    const ms = await page.locator('.ux-appear').first().evaluate(el => parseFloat(getComputedStyle(el).animationDuration) * 1000);
    expect(ms).toBeLessThan(1);
  });
});

test('la barra con «Carreras» no desborda a 640, 768 y 1024 px', async ({ page }) => {
  await register(page, uniqueStudent('carreras-nav'));
  for (const width of [640, 768, 1024]) {
    await page.setViewportSize({ width, height: 800 });
    const over = await page.locator('header.sticky > div').evaluate(el => el.scrollWidth - el.clientWidth);
    expect(over, `desborde a ${width}px`).toBeLessThanOrEqual(0);
  }
});
