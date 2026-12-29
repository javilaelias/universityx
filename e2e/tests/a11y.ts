import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

// EQ-20261224-2: auditoría WCAG 2.2 AA con axe-core. Falla con violaciones serious/critical; las moderate/minor
// se listan en la salida sin romper la suite.
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

export async function audit(page: Page, label: string) {
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const fmt = (v: (typeof violations)[number]) =>
    `${v.impact} ${v.id}: ${v.help} → ${v.nodes.slice(0, 3).map(n => `${n.target.join(' ')} ${n.html.slice(0, 160)}`).join(' | ')}`;
  const minor = violations.filter(v => v.impact !== 'serious' && v.impact !== 'critical');
  if (minor.length) console.log(`[a11y ${label}] menores:\n  ${minor.map(fmt).join('\n  ')}`);
  const grave = violations.filter(v => v.impact === 'serious' || v.impact === 'critical').map(fmt);
  expect(grave, `[a11y ${label}]`).toEqual([]);
}

// Escritorio y móvil (375 px: el Navbar oculta textos con `sm:`), restaurando el tamaño original.
export async function auditDesktopAndMobile(page: Page, label: string) {
  await audit(page, `${label} escritorio`);
  const size = page.viewportSize();
  await page.setViewportSize({ width: 375, height: 812 });
  await audit(page, `${label} 375px`);
  if (size) await page.setViewportSize(size);
}
