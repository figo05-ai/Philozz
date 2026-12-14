import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { getRepositoryDataSource } from '@/cms/repositories';

const originalEnv = { ...process.env };

function resetEnv() {
  process.env = { ...originalEnv };
  delete process.env.NEXT_PHASE;
  delete process.env.FIREBASE_PROJECT_ID;
  delete process.env.FIREBASE_CLIENT_EMAIL;
  delete process.env.FIREBASE_PRIVATE_KEY;
  delete process.env.FIRESTORE_EMULATOR_HOST;
  delete process.env.ALLOW_LOCAL_CMS_IN_PRODUCTION;
  delete process.env.CMS_DATA_SOURCE;
}

describe('CMS data-source selection', () => {
  beforeEach(resetEnv);
  afterEach(resetEnv);

  it('defaults to local outside production', () => {
    (process.env as Record<string, string | undefined>).NODE_ENV = 'test';
    expect(getRepositoryDataSource()).toBe('local');
  });

  it('honours an explicit local source in development', () => {
    (process.env as Record<string, string | undefined>).NODE_ENV = 'development';
    process.env.CMS_DATA_SOURCE = 'local';
    expect(getRepositoryDataSource()).toBe('local');
  });

  it('forces Firestore in production runtime when Firebase credentials exist', () => {
    (process.env as Record<string, string | undefined>).NODE_ENV = 'production';
    process.env.CMS_DATA_SOURCE = 'local';
    process.env.FIREBASE_PROJECT_ID = 'demo';
    process.env.FIREBASE_CLIENT_EMAIL = 'demo@example.com';
    process.env.FIREBASE_PRIVATE_KEY = 'key';
    expect(getRepositoryDataSource()).toBe('firestore');
  });

  it('falls back to local in production when credentials are missing', () => {
    (process.env as Record<string, string | undefined>).NODE_ENV = 'production';
    process.env.CMS_DATA_SOURCE = 'local';
    expect(getRepositoryDataSource()).toBe('local');
  });

  it('keeps the build phase on local for CI stability', () => {
    (process.env as Record<string, string | undefined>).NODE_ENV = 'production';
    process.env.CMS_DATA_SOURCE = 'local';
    process.env.NEXT_PHASE = 'phase-production-build';
    process.env.FIREBASE_PROJECT_ID = 'demo';
    process.env.FIREBASE_CLIENT_EMAIL = 'demo@example.com';
    process.env.FIREBASE_PRIVATE_KEY = 'key';
    expect(getRepositoryDataSource()).toBe('local');
  });

  it('rejects unknown sources', () => {
    process.env.CMS_DATA_SOURCE = 'mysql';
    expect(() => getRepositoryDataSource()).toThrow(/Invalid CMS_DATA_SOURCE/);
  });
});
