import type { MetadataRoute } from 'next';
import { BUSINESS } from '@/config/business';
import { IS_PUBLIC_LAUNCH } from '@/config/deployment';

export default function robots(): MetadataRoute.Robots {
  if (!IS_PUBLIC_LAUNCH) {
    return {
      rules: { userAgent: '*', allow: '/' },
      host: BUSINESS.domain,
    };
  }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/__debug'] },
    sitemap: [`${BUSINESS.domain}/sitemap.xml`, `${BUSINESS.domain}/image-sitemap.xml`],
    host: BUSINESS.domain,
  };
}
