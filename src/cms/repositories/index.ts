/**
 * PHILOZZ CMS — Repositories Barrel & Configuration-Driven Provider
 * Phase 16D.0: Firestore Foundation & Safe Content Migration
 *
 * Exposes repository singletons. Caller code consumes IProjectRepository,
 * IArticleRepository, etc. without knowing whether the backend is local in-memory
 * or remote Firestore.
 *
 * Switching is controlled explicitly by CMS_DATA_SOURCE ('local' | 'firestore').
 * Default is 'local' to preserve all existing content while Firestore activation
 * is verified.
 * Failures in configured Firestore reads NEVER silently fall back to local data.
 */

import { LocalProjectRepository } from './local/localProjectRepository';
import { LocalArticleRepository } from './local/localArticleRepository';
import { LocalSiteContentRepository } from './local/localSiteContentRepository';
import { LocalMediaRepository } from './local/localMediaRepository';
import { LocalAuditLogRepository } from './local/localAuditLogRepository';

import { FirestoreProjectRepository } from './firestore/firestoreProjectRepository';
import { FirestoreArticleRepository } from './firestore/firestoreArticleRepository';
import { FirestoreSiteContentRepository } from './firestore/firestoreSiteContentRepository';
import { FirestoreMediaRepository } from './firestore/firestoreMediaRepository';
import { FirestoreAuditLogRepository } from './firestore/firestoreAuditLogRepository';

import {
  IProjectRepository,
  IArticleRepository,
  ISiteContentRepository,
  IMediaRepository,
  IAuditLogRepository,
} from './types';

export * from './types';
export * from './local/localProjectRepository';
export * from './local/localArticleRepository';
export * from './local/localSiteContentRepository';
export * from './local/localMediaRepository';
export * from './local/localAuditLogRepository';
export * from './firestore';

export type RepositoryDataSource = 'local' | 'firestore';

function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build';
}

function hasFirebaseAdminConfig(): boolean {
  return Boolean(
    process.env.FIRESTORE_EMULATOR_HOST ||
      (process.env.FIREBASE_PROJECT_ID &&
        process.env.FIREBASE_CLIENT_EMAIL &&
        process.env.FIREBASE_PRIVATE_KEY)
  );
}

export function getRepositoryDataSource(): RepositoryDataSource {
  const raw = process.env.CMS_DATA_SOURCE;
  const requested = (
    !raw || raw.trim() === '' ? 'local' : raw.toLowerCase().trim()
  ) as RepositoryDataSource;

  if (requested !== 'local' && requested !== 'firestore') {
    throw new Error(
      `Invalid CMS_DATA_SOURCE configuration: "${raw}". Supported values are "local" or "firestore".`
    );
  }

  // Production must never write CMS content into an in-memory repository.
  // Keep the build phase on the requested source (CI can build without cloud
  // credentials), then force Firestore at runtime when it is configured.
  if (
    requested === 'local' &&
    isProductionRuntime() &&
    process.env.ALLOW_LOCAL_CMS_IN_PRODUCTION !== 'true'
  ) {
    if (hasFirebaseAdminConfig()) {
      console.warn('[cms] Production runtime is using Firestore instead of the in-memory local CMS.');
      return 'firestore';
    }
    console.warn(
      '[cms] Production runtime requested the local CMS but Firebase Admin credentials are missing; falling back to local content. Set FIREBASE_* or ALLOW_LOCAL_CMS_IN_PRODUCTION=true explicitly.'
    );
  }

  return requested;
}

export interface CMSRepositories {
  projects: IProjectRepository;
  articles: IArticleRepository;
  siteContent: ISiteContentRepository;
  media: IMediaRepository;
  auditLogs: IAuditLogRepository;
}

/**
 * Repository Factory: Explicitly construct local or Firestore instances
 */
export function createRepositories(source?: RepositoryDataSource): CMSRepositories {
  const targetSource = source ?? getRepositoryDataSource();

  if (targetSource === 'firestore') {
    return {
      projects: new FirestoreProjectRepository(),
      articles: new FirestoreArticleRepository(),
      siteContent: new FirestoreSiteContentRepository(),
      media: new FirestoreMediaRepository(),
      auditLogs: new FirestoreAuditLogRepository(),
    };
  }

  const isCloudMedia = process.env.MEDIA_STORAGE_PROVIDER?.toLowerCase().trim() === 'imagekit';
  const hasFirebase = Boolean(
    process.env.FIRESTORE_EMULATOR_HOST ||
      (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_PRIVATE_KEY)
  );

  return {
    projects: new LocalProjectRepository(),
    articles: new LocalArticleRepository(),
    siteContent: new LocalSiteContentRepository(),
    media: isCloudMedia && hasFirebase ? new FirestoreMediaRepository() : new LocalMediaRepository(),
    auditLogs: isCloudMedia && hasFirebase ? new FirestoreAuditLogRepository() : new LocalAuditLogRepository(),
  };
}

// Global Singletons wired according to CMS_DATA_SOURCE
const activeRepositories = createRepositories();

export const projectRepository: IProjectRepository = activeRepositories.projects;
export const articleRepository: IArticleRepository = activeRepositories.articles;
export const siteContentRepository: ISiteContentRepository = activeRepositories.siteContent;
export const mediaRepository: IMediaRepository = activeRepositories.media;
export const auditLogRepository: IAuditLogRepository = activeRepositories.auditLogs;
