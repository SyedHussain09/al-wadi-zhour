import { BUSINESS, type Locale } from '@/config/business';
import type { FAQItem } from '@/content/types';

function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${BUSINESS.domain}/#website`,
        name: BUSINESS.brandName,
        alternateName: BUSINESS.legalName,
        url: BUSINESS.domain,
        inLanguage: ['en-AE', 'ar-AE'],
      },
      {
        '@type': 'Organization',
        '@id': `${BUSINESS.domain}/#organization`,
        name: BUSINESS.brandName,
        legalName: BUSINESS.legalName,
        alternateName: BUSINESS.legalNameArabic,
        url: BUSINESS.domain,
        logo: `${BUSINESS.domain}/images/brand-logo.webp`,
        email: BUSINESS.email,
        telephone: BUSINESS.displayPhone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Deira',
          addressLocality: 'Dubai',
          addressRegion: 'Dubai',
          addressCountry: 'AE',
        },
        areaServed: BUSINESS.coverage.en.map((name) => ({ '@type': 'AdministrativeArea', name })),
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: BUSINESS.displayPhone,
          email: BUSINESS.email,
          contactType: 'customer service',
          availableLanguage: ['English', 'Arabic'],
        },
      },
    ],
  };
  return <JsonLd data={data} />;
}

export function BreadcrumbStructuredData({ locale, page, label }: { locale: Locale; page: string; label: string }) {
  return <JsonLd data={{
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: locale === 'ar' ? 'الرئيسية' : 'Home',
        item: `${BUSINESS.domain}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: label,
        item: `${BUSINESS.domain}/${locale}/${page}`,
      },
    ],
  }} />;
}

export function FAQStructuredData({ items }: { items: FAQItem[] }) {
  return <JsonLd data={{
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }} />;
}
