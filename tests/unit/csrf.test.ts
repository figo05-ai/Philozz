import { describe, expect, it } from 'vitest';
import type { NextRequest } from 'next/server';
import { validateCsrfOrigin } from '@/lib/auth/csrf';

function request(headers: Record<string, string>): NextRequest {
  return {
    headers: {
      get: (key: string) => headers[key.toLowerCase()] ?? null,
    },
    nextUrl: { host: 'www.philozz.com' },
  } as unknown as NextRequest;
}

describe('CSRF origin validation', () => {
  it('rejects requests with no origin or referer', () => {
    const result = validateCsrfOrigin(request({}));
    expect(result.valid).toBe(false);
  });

  it('accepts the request host origin', () => {
    const result = validateCsrfOrigin(
      request({ origin: 'https://www.philozz.com', host: 'www.philozz.com' })
    );
    expect(result.valid).toBe(true);
  });

  it('rejects a cross-origin request', () => {
    const result = validateCsrfOrigin(
      request({ origin: 'https://evil.example', host: 'www.philozz.com' })
    );
    expect(result.valid).toBe(false);
  });

  it('rejects a cross-origin referer', () => {
    const result = validateCsrfOrigin(
      request({ referer: 'https://evil.example/page', host: 'www.philozz.com' })
    );
    expect(result.valid).toBe(false);
  });
});
