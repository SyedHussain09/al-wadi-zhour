import type { MetadataRoute } from 'next';
import { BUSINESS } from '@/config/business';
import { PAGE_SLUGS } from '@/lib/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', ...PAGE_SLUGS.map((page) => `/${page}`)];
  const localized = routes.flatMap((route) => ['en', 'ar'].map((locale) => ({
    url: `${BUSINESS.domain}/${locale}${route}`,
    lastModified: new Date('2026-08-27'),
    changeFrequency: route === '' ? 'monthly' as const : 'yearly' as const,
    priority: route === '' ? 1 : route === '/manpower' || route === '/travel' ? 0.9 : 0.6,
    alternates: { languages: {
      'en-AE': `${BUSINESS.domain}/en${route}`,
      'ar-AE': `${BUSINESS.domain}/ar${route}`,
      'x-default': route === '' ? BUSINESS.domain : `${BUSINESS.domain}/en${route}`,
    } },
  })));
  return [{
    url: BUSINESS.domain,
    lastModified: new Date('2026-08-27'),
    changeFrequency: 'yearly' as const,
    priority: 0.4,
    alternates: { languages: {
      'en-AE': `${BUSINESS.domain}/en`,
      'ar-AE': `${BUSINESS.domain}/ar`,
      'x-default': BUSINESS.domain,
    } },
  }, ...localized];
}
