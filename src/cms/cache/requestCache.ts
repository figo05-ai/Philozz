import { cache } from 'react';
import { articleRepository, projectRepository, siteContentRepository } from '../repositories';
import { canonicalPersonName } from '@/lib/identity';

/**
 * Per-request memoization for public CMS reads.
 * Layout, page metadata and page bodies run in the same request; React.cache
 * prevents duplicate Firestore reads without leaking data across requests.
 */
export const getCachedSeoConfig = cache(() => siteContentRepository.getSeoConfig());
export const getCachedBrandInfo = cache(async () => {
  const brand = await siteContentRepository.getBrandInfo();
  return {
    ...brand,
    // Public display always uses the canonical spelling of the real name.
    developerName: canonicalPersonName(brand.developerName),
  };
});
export const getCachedHomepageConfig = cache(() => siteContentRepository.getHomepageConfig());
export const getCachedTechnologies = cache(() => siteContentRepository.getTechnologies());
export const getCachedOrbitSlots = cache(() => siteContentRepository.getOrbitSlots());
export const getCachedExpertiseAreas = cache(() => siteContentRepository.getExpertiseAreas());
export const getCachedPublishedProjects = cache(() => projectRepository.getAll({ status: 'published' }));
export const getCachedPublishedArticles = cache(() => articleRepository.getAll({ status: 'published' }));
