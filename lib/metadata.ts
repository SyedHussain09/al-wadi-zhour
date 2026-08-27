import type { Metadata } from 'next';
import { BUSINESS, type Locale } from '@/config/business';
import { localePath, type PageSlug } from '@/lib/routes';

interface MetadataInput {
  locale: Locale;
  title: string;
  description: string;
  slug?: PageSlug;
}

export function buildMetadata({ locale, title, description, slug }: MetadataInput): Metadata {
  const path = localePath(locale, slug);
  const image = locale === 'ar' ? '/images/og-ar.png' : '/images/og-en.png';
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        'en-AE': localePath('en', slug),
        'ar-AE': localePath('ar', slug),
        'x-default': slug ? localePath('en', slug) : '/',
      },
    },
    openGraph: {
      type: 'website',
      siteName: BUSINESS.brandName,
      locale: locale === 'ar' ? 'ar_AE' : 'en_AE',
      alternateLocale: locale === 'ar' ? ['en_AE'] : ['ar_AE'],
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: BUSINESS.brandName }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
