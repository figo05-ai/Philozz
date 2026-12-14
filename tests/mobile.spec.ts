import { test, expect, devices } from '@playwright/test';

test.use({ ...devices['Pixel 7'] });

test('mobile homepage skips the intro, uses the real fonts and has no WebGL canvas', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  await page.goto('/');
  await page.waitForTimeout(1500);

  await expect(page.locator('.golden-gateway-v3-overlay')).toHaveCount(0);
  expect(await page.locator('canvas').count()).toBe(0);

  const fontTokens = await page.evaluate(() => ({
    serif: getComputedStyle(document.documentElement).getPropertyValue('--font-serif'),
    body: getComputedStyle(document.body).fontFamily,
  }));
  expect(fontTokens.serif).toContain('Playfair Display');
  expect(fontTokens.body).toContain('Plus Jakarta Sans');

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
  );
  expect(hasHorizontalOverflow).toBe(false);
  expect(errors).toEqual([]);
});

test('academy case study keeps the full optimized screenshot gallery', async ({ page }) => {
  await page.goto('/work/academy-lms');
  await page.waitForTimeout(1200);
  await page.getByRole('heading', { name: 'Project Showcase Gallery' }).scrollIntoViewIfNeeded();

  const cards = page.locator('.gallery-thumb-card');
  await expect(cards).toHaveCount(46);

  const firstImage = cards.first().locator('img');
  await expect(firstImage).toHaveAttribute('src', /\/_next\/image/);
});
