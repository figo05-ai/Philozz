import { test, expect } from '@playwright/test';

test('desktop homepage keeps the 3D canvas and security headers', async ({ page, request }) => {
  const response = await request.get('/');
  expect(response.headers()['x-content-type-options']).toBe('nosniff');
  expect(response.headers()['x-frame-options']).toBe('DENY');
  expect(response.headers()['referrer-policy']).toBe('strict-origin-when-cross-origin');

  await page.goto('/?gateway=off');
  await page.waitForTimeout(1500);
  expect(await page.locator('canvas').count()).toBe(1);
});

test('desktop fast-scroll bounce restores hero and keeps project cards intact', async ({ page }) => {
  await page.goto('/?gateway=off');
  await page.waitForTimeout(900);

  // Jump to the bottom, then straight back to the top (fast-scroll regression).
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(900);

  const topState = await page.evaluate(() => {
    const bg = document.querySelector('.hero-cinematic-bg-wrap');
    const img = document.querySelector('.hero-cinematic-bg-img');
    return {
      bgOpacity: bg ? getComputedStyle(bg).opacity : null,
      imgDisplay: img ? getComputedStyle(img).display : null,
      overlays: document.querySelectorAll(
        '.about-skills-circuit-overlay, .skills-to-projects-transition-layer, .projects-to-blog-transition-layer, .final-commit-overlay'
      ).length,
    };
  });
  expect(topState.bgOpacity).toBe('1');
  expect(topState.imgDisplay).not.toBe('none');
  expect(topState.overlays).toBe(0);

  // Projects resting state must not stay dimmed or scaled after the bounce.
  await page.evaluate(() => {
    const section = document.getElementById('projects');
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top - 80, behavior: 'instant' });
  });
  await page.waitForTimeout(900);
  const cards = await page.evaluate(() =>
    Array.from(document.querySelectorAll('#projects .gallery-project-card')).map((el) => {
      const style = getComputedStyle(el);
      return { opacity: style.opacity, transform: style.transform };
    })
  );
  expect(cards.length).toBeGreaterThan(0);
  for (const card of cards) {
    expect(card.opacity).toBe('1');
    expect(card.transform).toBe('none');
  }
});

test('sitemap and OG image use the canonical production domain', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  const body = await sitemap.text();
  expect(body).toContain('<loc>https://www.philozz.com</loc>');
  expect(body).not.toContain('<loc>https://philozz.com/</loc>');

  const og = await request.get('/images/philozz-og-1200x630.jpg');
  expect(og.status()).toBe(200);
  expect(og.headers()['content-type']).toContain('image/jpeg');
});
