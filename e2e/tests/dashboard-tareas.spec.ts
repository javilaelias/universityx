import { test, expect } from './fixtures';
import { ADMIN, COURSE_ID, COURSE_TITLE, uniqueStudent, register, login, logout } from './helpers';

// UC0: con tareas pendientes el dashboard reventaba (`getTime` sobre texto ISO).
test('dashboard de un usuario de inducción con quiz pendiente', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const setInduction = async (on: boolean) => {
    const res = await page.request.patch(`/api/admin/courses/${COURSE_ID}/induction`, { data: { induction: on } });
    expect(res.ok()).toBe(true);
  };
  const asAdmin = async (on: boolean) => {
    await login(page, ADMIN.email, ADMIN.password);
    await expect(page).toHaveURL(/\/dashboard/);
    await setInduction(on);
    await logout(page);
  };

  await asAdmin(true);
  try {
    await register(page, uniqueStudent('tareas'));
    const card = page.locator('div.group', { hasText: COURSE_TITLE });
    await expect(card.getByText('Inducción', { exact: true })).toBeVisible();
    const tasks = page.locator('section', { has: page.getByRole('heading', { name: /Tareas pendientes/ }) });
    await expect(tasks.getByText('Quiz: Conceptos básicos')).toBeVisible();
    await expect(tasks.getByText(COURSE_TITLE).first()).toBeVisible();
    expect(errors).toEqual([]);
  } finally {
    await page.context().clearCookies();
    await asAdmin(false);
  }
});
