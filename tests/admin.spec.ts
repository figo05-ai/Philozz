import { test, expect } from '@playwright/test';

test('admin routes redirect unauthenticated visitors to login', async ({ request }) => {
  const response = await request.get('/admin', { maxRedirects: 0 });
  expect([302, 307, 308]).toContain(response.status());
  expect(response.headers()['location']).toContain('/admin/login');
});

test('admin login page renders the owner credentials form', async ({ page }) => {
  await page.goto('/admin/login');
  await expect(page.getByLabel('Owner Email')).toBeVisible();
  await expect(page.getByLabel('Password')).toBeVisible();
});

test('admin login HTML is server-rendered and never an empty shell', async ({ request }) => {
  const response = await request.get('/admin/login');
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html.length).toBeGreaterThan(1000);
  expect(html).toContain('Owner Email');
  expect(html).toContain('Sign In to Admin');
});

test('session endpoint rejects a cross-origin request', async ({ request }) => {
  const response = await request.post('/api/auth/session', {
    headers: {
      origin: 'https://evil.example',
      referer: 'https://evil.example/',
    },
    data: {},
  });
  expect(response.status()).toBeGreaterThanOrEqual(400);
});

test('logout endpoint rejects a cross-origin request', async ({ request }) => {
  const response = await request.post('/api/auth/logout', {
    headers: {
      origin: 'https://evil.example',
      referer: 'https://evil.example/',
    },
  });
  expect(response.status()).toBeGreaterThanOrEqual(400);
});
