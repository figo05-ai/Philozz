import { cache } from 'react';
import { BRAND_INFO } from '@/data/portfolioData';
import { ProjectItem, NoteItem } from '@/types';
import { ProjectEntity } from '@/cms/models/project';
import { ArticleEntity } from '@/cms/models/article';
import { projectRepository, articleRepository, siteContentRepository } from '@/cms/repositories';
import { BrandInfoEntity, SiteSeoConfigEntity } from '@/cms/models/site';
import {
  PERSON_IDENTITY,
  canonicalPersonName,
  ensureIdentityInTitle,
  getIdentityDescription,
} from '@/lib/identity';

export const SITE_CONFIG = {
  name: BRAND_INFO.name, // 'PHILOZZ'
  developerName: PERSON_IDENTITY.primaryName,
  role: BRAND_INFO.role, // 'Full-Stack Software Engineer'
  tagline: BRAND_INFO.tagline, // 'Full-Stack Engineer. Backend at Heart.'
  url: 'https://www.philozz.com',
  description: PERSON_IDENTITY.description,
  ogImage: 'https://www.philozz.com/images/philozz-og-1200x630.jpg',
  locale: 'en_US',
  github: BRAND_INFO.github,
  linkedin: BRAND_INFO.linkedin,
  facebook: BRAND_INFO.facebook,
  email: BRAND_INFO.email,
  location: BRAND_INFO.location,
} as const;

/**
 * Technical SEO: Fetch active published (or draft preview) SEO configuration.
 */
export async function getDynamicSeoConfig(options?: { preview?: boolean }): Promise<SiteSeoConfigEntity> {
  return siteContentRepository.getSeoConfig(options);
}

/**
 * Data abstraction layer for SEO metadata, dynamic routes, and sitemap generation.
 * Wired directly through the CMS repository layer.
 */
export const getPublishedProjects = cache(async (): Promise<ProjectEntity[]> => {
  return projectRepository.getAll({ status: 'published' });
});

export const getProjectBySlug = cache(async (slug: string): Promise<ProjectEntity | undefined> => {
  const project = await projectRepository.getBySlug(slug);
  if (!project || project.status !== 'published' || project.isDeleted) {
    return undefined;
  }
  return project;
});

/**
 * Data abstraction layer for published notes/articles.
 * Wired directly through the CMS repository layer.
 */
export const getPublishedNotes = cache(async (): Promise<ArticleEntity[]> => {
  return articleRepository.getAll({ status: 'published' });
});

export const getNoteBySlug = cache(async (slug: string): Promise<ArticleEntity | undefined> => {
  const note = await articleRepository.getBySlug(slug);
  if (!note || note.status !== 'published' || note.isDeleted) {
    return undefined;
  }
  return note;
});

/**
 * Safely parse date strings from note metadata into ISO 8601 strings.
 * Falls back to undefined if date is not parseable to avoid fabricating invalid timestamps.
 */
export function parseIsoDate(dateStr?: string): string | undefined {
  if (!dateStr) return undefined;
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? undefined : d.toISOString();
}

/**
 * Generates Schema.org JSON-LD for the primary person / website.
 */
export function getPersonAndWebSiteJsonLd(
  brandInfo?: BrandInfoEntity,
  seoConfig?: SiteSeoConfigEntity
) {
  const configuredName = brandInfo?.developerName || canonicalPersonName(BRAND_INFO.developerName);
  const brandName = brandInfo?.name || SITE_CONFIG.name;
  const role = brandInfo?.role || SITE_CONFIG.role;
  const desc = getIdentityDescription(
    seoConfig?.defaultDescription || brandInfo?.statement
  );
  const github = brandInfo?.github || SITE_CONFIG.github;
  const linkedin = brandInfo?.linkedin || SITE_CONFIG.linkedin;
  const facebook = brandInfo?.facebook || SITE_CONFIG.facebook;
  const email = brandInfo?.email || SITE_CONFIG.email;
  const locality = brandInfo?.location ? brandInfo.location.split(',')[0].trim() : 'Alexandria';
  const alternateNames = Array.from(
    new Set(
      [
        ...PERSON_IDENTITY.alternateNames,
        configuredName,
        brandName,
      ].filter(
        (name): name is string =>
          Boolean(name) && name !== PERSON_IDENTITY.primaryName
      )
    )
  );
  const sameAs = Array.from(new Set([github, linkedin, facebook].filter(Boolean)));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_CONFIG.url}/#person`,
        name: PERSON_IDENTITY.primaryName,
        givenName: PERSON_IDENTITY.givenName,
        familyName: PERSON_IDENTITY.familyName,
        alternateName: alternateNames,
        jobTitle: role,
        description: desc,
        url: SITE_CONFIG.url,
        mainEntityOfPage: `${SITE_CONFIG.url}/`,
        image: {
          '@type': 'ImageObject',
          '@id': `${SITE_CONFIG.url}/#portrait`,
          url: PERSON_IDENTITY.avatarUrl,
          caption: `${PERSON_IDENTITY.primaryName} — ${role}`,
        },
        email,
        sameAs,
        knowsAbout: [...PERSON_IDENTITY.knowsAbout],
        hasOccupation: {
          '@type': 'Occupation',
          name: role,
          alternateName: 'مهندس برمجيات متكامل',
          occupationLocation: {
            '@type': 'City',
            name: locality,
          },
          skills: PERSON_IDENTITY.knowsAbout.join(', '),
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: locality,
          addressCountry: 'EG',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: brandName,
        alternateName: [
          `${PERSON_IDENTITY.primaryName} Portfolio`,
          `${brandName} Portfolio`,
          brandName,
        ],
        description: desc,
        publisher: {
          '@id': `${SITE_CONFIG.url}/#person`,
        },
        inLanguage: ['en-US', 'ar'],
      },
    ],
  };
}

/**
 * ProfilePage node for the homepage. Ties the page itself to the canonical
 * Person entity declared in the root layout.
 */
export function getProfilePageJsonLd(
  brandInfo?: BrandInfoEntity,
  seoConfig?: SiteSeoConfigEntity
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_CONFIG.url}/#profile-page`,
    url: `${SITE_CONFIG.url}/`,
    name: ensureIdentityInTitle(
      seoConfig?.homepage?.title || seoConfig?.siteTitle,
      PERSON_IDENTITY.title
    ),
    description: getIdentityDescription(
      seoConfig?.homepage?.description || seoConfig?.defaultDescription
    ),
    inLanguage: 'en-US',
    isPartOf: {
      '@id': `${SITE_CONFIG.url}/#website`,
    },
    mainEntity: {
      '@id': `${SITE_CONFIG.url}/#person`,
    },
    about: {
      '@id': `${SITE_CONFIG.url}/#person`,
    },
  };
}

/**
 * Generates Schema.org JSON-LD for an engineering Case Study.
 */
export function getCaseStudyJsonLd(project: ProjectEntity | ProjectItem, brandInfo?: BrandInfoEntity) {
  const brandName = brandInfo?.name || SITE_CONFIG.name;

  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${SITE_CONFIG.url}/work/${project.slug}#case-study`,
    headline: `${project.title}: ${project.tagline}`,
    description: project.summary,
    url: `${SITE_CONFIG.url}/work/${project.slug}`,
    inLanguage: 'en-US',
    isPartOf: {
      '@id': `${SITE_CONFIG.url}/#website`,
    },
    author: {
      '@type': 'Person',
      '@id': `${SITE_CONFIG.url}/#person`,
      name: PERSON_IDENTITY.primaryName,
      alternateName: [brandName, ...PERSON_IDENTITY.alternateNames],
      url: SITE_CONFIG.url,
    },
    about: {
      '@type': 'SoftwareSourceCode',
      name: project.title,
      description: project.summary,
      programmingLanguage: project.technologies,
    },
    keywords: project.technologies.join(', '),
  };
}

/**
 * Generates Schema.org JSON-LD for an Engineering Journal / Blog Note.
 */
export function getNoteJsonLd(note: ArticleEntity | NoteItem, brandInfo?: BrandInfoEntity) {
  const brandName = brandInfo?.name || SITE_CONFIG.name;
  const publishedDate = parseIsoDate(note.date);

  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${SITE_CONFIG.url}/notes/${note.slug}#article`,
    headline: note.title,
    description: note.abstract,
    url: `${SITE_CONFIG.url}/notes/${note.slug}`,
    inLanguage: 'en-US',
    isPartOf: {
      '@id': `${SITE_CONFIG.url}/#website`,
    },
    author: {
      '@type': 'Person',
      '@id': `${SITE_CONFIG.url}/#person`,
      name: PERSON_IDENTITY.primaryName,
      alternateName: [brandName, ...PERSON_IDENTITY.alternateNames],
      url: SITE_CONFIG.url,
    },
    publisher: {
      '@type': 'Person',
      '@id': `${SITE_CONFIG.url}/#person`,
      name: PERSON_IDENTITY.primaryName,
      url: SITE_CONFIG.url,
    },
    ...(publishedDate ? { datePublished: publishedDate } : {}),
    keywords: note.tags ? note.tags.join(', ') : note.category,
    articleSection: note.category,
  };
}

/**
 * Generates Schema.org BreadcrumbList JSON-LD.
 */
export function getBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.url}${item.url}`,
    })),
  };
}
