import { test, expect } from './fixtures';
import { ADMIN, uniqueStudent, register, login } from './helpers';

test('admin: usuarios, cursos y tickets cargan', async ({ page }) => {
  await login(page, ADMIN.email, ADMIN.password);
  await expect(page).toHaveURL(/\/dashboard/);
  await page.goto('/admin');
  await expect(page.getByRole('heading', { name: 'Administración' })).toBeVisible();

  await expect(page.getByRole('tab', { name: 'Usuarios' })).toHaveAttribute('aria-selected', 'true');
  await page.getByPlaceholder('Buscar por nombre o correo').fill(ADMIN.email);
  await page.getByPlaceholder('Buscar por nombre o correo').press('Enter');
  await expect(page.getByRole('cell', { name: ADMIN.email })).toBeVisible();

  await page.getByRole('tab', { name: 'Cursos' }).click();
  await expect(page.getByText('Fundamentos de Bases de Datos').first()).toBeVisible();

  await page.getByRole('tab', { name: 'Tickets' }).click();
  await expect(page.getByRole('tab', { name: 'Tickets' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByText('No se pudo completar la acción.')).toHaveCount(0);
});

test('admin: el alta y la desactivación quedan en la auditoría', async ({ page }) => {
  await login(page, ADMIN.email, ADMIN.password);
  await expect(page).toHaveURL(/\/dashboard/);
  const user = uniqueStudent('audit');
  const created = await page.request.post('/api/admin/users', {
    data: { email: user.email, fullName: user.name, role: 'student', password: user.password },
  });
  expect(created.status()).toBe(201);
  const { id } = (await created.json()).user;
  expect((await page.request.patch(`/api/admin/users/${id}`, { data: { isActive: false } })).status()).toBe(200);

  await page.goto('/admin');
  await page.getByRole('tab', { name: 'Auditoría' }).click();
  const rows = page.getByRole('row').filter({ hasText: user.email });
  await expect(rows).toHaveCount(2);
  await expect(rows.first()).toContainText('Desactivación');
  await expect(rows.last()).toContainText('Alta de usuario');
});

test('admin: un estudiante no entra y la API responde 403', async ({ page }) => {
  await register(page, uniqueStudent('noadmin'));
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/dashboard/);
  const res = await page.request.get('/api/admin/users');
  expect(res.status()).toBe(403);
});

test('admin: cambiar el estado de un ticket', async ({ page }) => {
  await login(page, ADMIN.email, ADMIN.password);
  await expect(page).toHaveURL(/\/dashboard/);
  const created = await page.request.post('/api/tickets', {
    data: { category: 'technical', subject: 'E2E estado de ticket', description: 'Descripción del ticket de estado.' },
  });
  expect(created.status()).toBe(201);
  const { id } = (await created.json()).ticket;
  const res = await page.request.put(`/api/admin/tickets/${id}/status`, { data: { status: 'resolved' } });
  expect(res.status()).toBe(200);
  expect((await res.json()).ticket.resolved_at).toBeTruthy();
});
