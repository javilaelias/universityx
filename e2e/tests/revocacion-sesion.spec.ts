import { test, expect } from './fixtures';
import { ADMIN, uniqueStudent, login } from './helpers';

// UC4b: desactivar a un usuario con la sesión web abierta la cierra sin que él haga nada.
test('admin desactiva a un usuario con sesión abierta y la sesión cae', async ({ page, browser }) => {
  await login(page, ADMIN.email, ADMIN.password);
  await expect(page).toHaveURL(/\/dashboard/);
  const user = uniqueStudent('revoke');
  const created = await page.request.post('/api/admin/users', {
    data: { email: user.email, fullName: user.name, role: 'student', password: user.password },
  });
  expect(created.status()).toBe(201);
  const { id } = (await created.json()).user;

  const context = await browser.newContext();
  const victim = await context.newPage();
  await login(victim, user.email, user.password);
  await expect(victim).toHaveURL(/\/dashboard/);

  expect((await page.request.patch(`/api/admin/users/${id}`, { data: { isActive: false } })).status()).toBe(200);

  await expect(victim).toHaveURL(/\/login\?error=SessionRevoked/, { timeout: 60_000 });
  await expect(victim.getByRole('alert').filter({ hasText: 'Tu sesión se cerró' })).toBeVisible();
  await victim.goto('/dashboard');
  await expect(victim).toHaveURL(/\/login/);
  await context.close();
});
