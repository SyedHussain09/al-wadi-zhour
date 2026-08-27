import type { MetadataRoute } from 'next';
import { BUSINESS } from '@/config/business';
import { PAGE_SLUGS } from '@/lib/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', ...PAGE_SLUGS.map((page) => `/${page}`)];
  return routes.flatMap((route) => ['en', 'ar'].map((locale) => ({
    url: `${BUSINESS.domain}/${locale}${route}`,
    lastModified: new Date('2026-08-27'),
    changeFrequency: route === '' ? 'monthly' as const : 'yearly' as const,
    priority: route === '' ? 1 : route === '/manpower' || route === '/travel' ? 0.9 : 0.6,
    alternates: { languages: { en: `${BUSINESS.domain}/en${route}`, ar: `${BUSINESS.domain}/ar${route}` } },
  })));
}
