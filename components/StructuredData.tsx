import { BUSINESS, type Locale } from '@/config/business';

export function StructuredData({ locale }: { locale: Locale }) {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${BUSINESS.domain}/#website`,
        name: BUSINESS.brandName,
        alternateName: BUSINESS.legalName,
        url: BUSINESS.domain,
        inLanguage: locale === 'ar' ? 'ar-AE' : 'en-AE',
      },
      {
        '@type': 'Organization',
        '@id': `${BUSINESS.domain}/#organization`,
        name: BUSINESS.brandName,
        legalName: locale === 'ar' ? BUSINESS.legalNameArabic : BUSINESS.legalName,
        url: BUSINESS.domain,
        logo: `${BUSINESS.domain}/icon-512.png`,
        email: BUSINESS.email,
        telephone: BUSINESS.displayPhone,
        address: {
          '@type': 'PostalAddress',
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
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
