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

test('sitemap and OG image use the canonical production domain', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  const body = await sitemap.text();
  expect(body).toContain('<loc>https://www.philozz.com</loc>');
  expect(body).not.toContain('<loc>https://philozz.com/</loc>');

  const og = await request.get('/images/philozz-og-1200x630.jpg');
  expect(og.status()).toBe(200);
  expect(og.headers()['content-type']).toContain('image/jpeg');
});
