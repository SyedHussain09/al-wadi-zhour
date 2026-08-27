import type { MetadataRoute } from 'next';
import { BUSINESS } from '@/config/business';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/__debug'] },
    sitemap: [`${BUSINESS.domain}/sitemap.xml`, `${BUSINESS.domain}/image-sitemap.xml`],
    host: BUSINESS.domain,
  };
}
