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

test('mobile bounce keeps the hero visual and project cards readable', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(700);

  const heroOpacity = await page.evaluate(() => {
    const frame = document.querySelector('.hero-mobile-visual-frame');
    return frame ? getComputedStyle(frame).opacity : null;
  });
  expect(heroOpacity).toBe('1');

  await page.evaluate(() => {
    const section = document.getElementById('projects');
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top - 40, behavior: 'instant' });
  });
  await page.waitForTimeout(800);

  const projectState = await page.evaluate(() =>
    Array.from(document.querySelectorAll('#projects .gallery-project-card')).map((el) => {
      const category = el.querySelector('.gallery-category-label');
      return {
        opacity: getComputedStyle(el).opacity,
        categoryClipped: category ? category.scrollWidth > category.clientWidth + 1 : false,
      };
    })
  );
  expect(projectState.length).toBeGreaterThan(0);
  for (const item of projectState) {
    expect(item.opacity).toBe('1');
    expect(item.categoryClipped).toBe(false);
  }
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
