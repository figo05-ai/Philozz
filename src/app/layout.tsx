import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans, JetBrains_Mono, Caveat } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

// Decorative signature only. Keep it out of the critical preload set so the
// hero image and body font win the first bandwidth race on mobile.
const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-caveat',
  display: 'swap',
  preload: false,
});

import { getPersonAndWebSiteJsonLd, SITE_CONFIG } from '@/lib/seoData';
import {
  PERSON_IDENTITY,
  canonicalPersonName,
  ensureIdentityInTitle,
  getIdentityDescription,
} from '@/lib/identity';
import { getCachedBrandInfo, getCachedSeoConfig } from '@/cms/cache/requestCache';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export async function generateMetadata(): Promise<Metadata> {
  const [seoConfig, brandInfo] = await Promise.all([
    getCachedSeoConfig(),
    getCachedBrandInfo(),
  ]);

  const brandName = brandInfo.name || SITE_CONFIG.name;
  const roleName = brandInfo.role || SITE_CONFIG.role;
  const siteTitle = ensureIdentityInTitle(
    seoConfig.siteTitle || `${brandName} // ${roleName}`,
    PERSON_IDENTITY.title
  );
  const configuredTitleTemplate = seoConfig.titleTemplate?.trim();
  const titleTemplate =
    !configuredTitleTemplate || !/\b(?:philopater|felopater)\b/i.test(configuredTitleTemplate)
      ? `%s // ${PERSON_IDENTITY.primaryName} (${brandName})`
      : configuredTitleTemplate;
  const description = getIdentityDescription(
    seoConfig.defaultDescription || SITE_CONFIG.description
  );
  const ogImage = seoConfig.defaultOgImage || '/images/philozz-og-1200x630.jpg';
  const authorName = canonicalPersonName(brandInfo.developerName || SITE_CONFIG.developerName);
  const keywords = Array.from(
    new Set([
      PERSON_IDENTITY.primaryName,
      ...PERSON_IDENTITY.alternateNames,
      ...(seoConfig.defaultKeywords || []),
    ])
  );

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: {
      default: siteTitle,
      template: titleTemplate,
    },
    description,
    keywords,
    authors: [{ name: authorName, url: SITE_CONFIG.url }],
    creator: authorName,
    publisher: authorName,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      locale: seoConfig.locale || SITE_CONFIG.locale,
      url: SITE_CONFIG.url,
      siteName: brandName,
      title: siteTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${authorName} (${brandName}) — ${roleName}`,
        },
      ],
    },
    twitter: {
      card: seoConfig.twitterCard || 'summary_large_image',
      title: siteTitle,
      description,
      images: [ogImage],
      creator: seoConfig.twitterCreator || '@philozz',
    },
    robots: {
      index: seoConfig.allowIndexing,
      follow: true,
      googleBot: {
        index: seoConfig.allowIndexing,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icons/philozz-favicon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/icons/philozz-favicon-16.png', sizes: '16x16', type: 'image/png' },
        { url: '/icon.svg', type: 'image/svg+xml' },
      ],
      shortcut: '/favicon.ico',
      apple: [
        { url: '/apple-icon.png', sizes: '128x128', type: 'image/png' },
      ],
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [seoConfig, brandInfo] = await Promise.all([
    getCachedSeoConfig(),
    getCachedBrandInfo(),
  ]);

  const jsonLd = getPersonAndWebSiteJsonLd(brandInfo, seoConfig);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Anti-Flicker & Session Check for Golden Gateway V3 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var params = new URLSearchParams(window.location.search);
                  var force = params.get('gateway') === 'force';
                  var off = params.get('gateway') === 'off' || params.get('gateway') === 'false';
                  var motionOff = params.get('motion') === 'off' || params.get('motion') === 'false';
                  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  var isMobile = window.matchMedia && window.matchMedia('(max-width: 960px)').matches;
                  var seen = false;
                  try {
                    seen = sessionStorage.getItem('philozz_golden_gateway_v3_seen') === 'true';
                  } catch (e) {}
                  if ((seen || off || motionOff || reduced || isMobile) && !force) {
                    document.documentElement.classList.add('gateway-dismissed');
                  } else {
                    document.documentElement.classList.add('gateway-active');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <noscript>
          <style>{`
            .golden-gateway-v3-overlay {
              display: none !important;
            }
          `}</style>
        </noscript>
      </head>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
