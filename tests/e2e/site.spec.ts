import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PT_ROUTES = [
  '/',
  '/sobre',
  '/areas',
  '/projetos',
  '/laboratorio',
  '/blog',
  '/contato',
  '/privacidade',
  '/indice',
];

const EN_ROUTES = [
  '/en',
  '/en/about',
  '/en/areas',
  '/en/projects',
  '/en/lab',
  '/en/blog',
  '/en/contact',
  '/en/privacy',
  '/en/site-index',
];

test.describe('Bloco Paralelo institutional website', () => {
  test('all PT-BR and EN routes load with valid metadata and zero accessibility violations', async ({
    page,
  }) => {
    for (const route of [...PT_ROUTES, ...EN_ROUTES]) {
      const response = await page.goto(route);
      expect(response?.status(), `Route ${route} should return 200`).toBe(200);

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);

      const axeResults = await new AxeBuilder({ page }).analyze();
      expect(axeResults.violations, `Axe violations on ${route}`).toEqual([]);
    }
  });

  test('all internal links resolve without 404s', async ({ page, request }) => {
    const checked = new Set<string>();
    for (const route of ['/', '/en', '/indice', '/en/site-index']) {
      await page.goto(route);
      const hrefs = await page
        .locator('a[href^="/"]')
        .evaluateAll((els) => els.map((el) => el.getAttribute('href') || ''));

      for (const href of hrefs) {
        if (!href || checked.has(href)) continue;
        checked.add(href);
        const res = await request.get(href);
        expect(res.status(), `Internal link ${href} should resolve`).toBe(200);
      }
    }
  });

  test('language switcher navigates between PT-BR and EN equivalents', async ({ page }) => {
    await page.goto('/projetos');
    await page.getByRole('link', { name: /Switch to English/i }).click();
    await expect(page).toHaveURL(/\/en\/projects$/);

    await page.getByRole('link', { name: /Mudar para Português/i }).click();
    await expect(page).toHaveURL(/\/projetos$/);
  });

  test('theme toggle persists dark mode across reloads', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('#theme-toggle');
    await toggle.click();
    await expect(page.locator('html')).toHaveClass(/dark/);

    await page.reload();
    await expect(page.locator('html')).toHaveClass(/dark/);
  });

  test('projects filter updates visible cards and empty state', async ({ page }) => {
    await page.goto('/projetos');
    await page.getByRole('button', { name: 'Software' }).click();
    await expect(page.locator('.project-card:not(.hidden)')).toHaveCount(1);

    await page.getByRole('button', { name: 'Dados & BI' }).click();
    await expect(page.locator('#projects-empty')).toBeVisible();

    await page.getByRole('button', { name: 'Todos' }).click();
    await expect(page.locator('.project-card:not(.hidden)')).toHaveCount(2);
  });

  test('custom 404 page renders on unknown routes', async ({ page }) => {
    const response = await page.goto('/rota-inexistente-teste');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText(/não encontrada/i);
  });

  test('no horizontal overflow on mobile and desktop', async ({ page }) => {
    for (const route of ['/', '/projetos', '/areas', '/contato']) {
      await page.goto(route);
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(hasOverflow, `Horizontal overflow detected on ${route}`).toBe(false);
    }
  });
});
