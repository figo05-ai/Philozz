import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { BlogArchiveView } from '@/components/BlogArchiveView';
import { getBreadcrumbJsonLd, SITE_CONFIG } from '@/lib/seoData';

import { articleRepository } from '@/cms/repositories';
import { getCachedSeoConfig } from '@/cms/cache/requestCache';

export async function generateMetadata(): Promise<Metadata> {
  const seoConfig = await getCachedSeoConfig();
  const blog = seoConfig.blogArchive;

  const title = blog?.title || 'Engineering Journal & Technical Notes';
  const description =
    blog?.description ||
    'Engineering notes, architectural postmortems, database query optimizations, and backend best practices written by Felopater Nabil (PHILOZZ).';
  const ogImage = blog?.ogImageUrl || seoConfig.defaultOgImage || '/images/philozz-og-1200x630.jpg';

  return {
    title,
    description,
    alternates: {
      canonical: '/blog',
    },
    openGraph: {
      type: 'website',
      locale: seoConfig.locale || SITE_CONFIG.locale,
      url: `${SITE_CONFIG.url}/blog`,
      siteName: SITE_CONFIG.name,
      title: `${title} // ${SITE_CONFIG.name}`,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `Engineering Journal // ${SITE_CONFIG.name}`,
        },
      ],
    },
    twitter: {
      card: seoConfig.twitterCard || 'summary_large_image',
      title: `${title} // ${SITE_CONFIG.name}`,
      description,
      images: [ogImage],
    },
  };
}

function BlogArchiveLoadingFallback() {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-obsidian)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--color-gold-light)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.9rem',
        letterSpacing: '0.08em',
      }}
    >
      LOADING_JOURNAL // PHILOZZ...
    </div>
  );
}

export default async function BlogArchivePage() {
  const [publishedArticles, categories] = await Promise.all([
    articleRepository.getAll({ status: 'published' }),
    articleRepository.getCategories(),
  ]);

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'Engineering Journal', url: '/blog' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Suspense fallback={<BlogArchiveLoadingFallback />}>
        <BlogArchiveView initialNotes={publishedArticles} initialCategories={categories} />
      </Suspense>
    </>
  );
}
