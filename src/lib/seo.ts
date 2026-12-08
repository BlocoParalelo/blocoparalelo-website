import { SITE_CONFIG, type Locale } from '@/data/site';

export interface SeoProps {
  title: string;
  description: string;
  locale: Locale;
  path: string;
  alternatePath: string;
  noindex?: boolean;
}

export function buildCanonicalUrl(path: string): string {
  const clean = path === '/' ? '' : path.replace(/\/+$/, '');
  return `${SITE_CONFIG.url}${clean || '/'}`;
}

export function buildOrganizationSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.email,
    slogan: SITE_CONFIG.slogan[locale],
    sameAs: [SITE_CONFIG.githubOrg],
    areaServed: 'BR',
  };
}
