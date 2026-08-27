import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CONTENT, isLocale } from '@/content';
import { isPageSlug, PAGE_SLUGS, type PageSlug } from '@/lib/routes';
import { buildMetadata } from '@/lib/metadata';
import { ServicePage } from '@/components/ServicePage';
import { AboutPage } from '@/components/AboutPage';
import { ContactPage } from '@/components/ContactPage';
import { LegalPage } from '@/components/LegalPage';

export function generateStaticParams() {
  return ['en', 'ar'].flatMap((locale) => PAGE_SLUGS.map((page) => ({ locale, page })));
}

function pageMeta(locale: 'en' | 'ar', page: PageSlug) {
  const content = CONTENT[locale];
  const values = {
    manpower: {
      title: locale === 'ar' ? 'استشارات القوى العاملة | AL WADI ZHOUR' : 'Workforce Consultancy | AL WADI ZHOUR',
      description: content.workforce.intro,
    },
    travel: {
      title: locale === 'ar' ? 'استفسارات السفر | AL WADI ZHOUR' : 'Travel Enquiry Support | AL WADI ZHOUR',
      description: content.travel.intro,
    },
    about: {
      title: locale === 'ar' ? 'من نحن | AL WADI ZHOUR' : 'About | AL WADI ZHOUR',
      description: content.about.intro,
    },
    contact: {
      title: locale === 'ar' ? 'تواصل معنا | AL WADI ZHOUR' : 'Contact | AL WADI ZHOUR',
      description: content.contact.intro,
    },
    privacy: {
      title: locale === 'ar' ? 'سياسة الخصوصية | AL WADI ZHOUR' : 'Privacy | AL WADI ZHOUR',
      description: content.privacy.intro,
    },
    terms: {
      title: locale === 'ar' ? 'الشروط والأحكام | AL WADI ZHOUR' : 'Terms | AL WADI ZHOUR',
      description: content.terms.intro,
    },
  } as const;
  return values[page];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; page: string }> }): Promise<Metadata> {
  const { locale, page } = await params;
  if (!isLocale(locale) || !isPageSlug(page)) return {};
  return buildMetadata({ locale, slug: page, ...pageMeta(locale, page) });
}

export default async function LocalizedPage({ params }: { params: Promise<{ locale: string; page: string }> }) {
  const { locale, page } = await params;
  if (!isLocale(locale) || !isPageSlug(page)) notFound();
  const content = CONTENT[locale];
  if (page === 'manpower') return <ServicePage locale={locale} content={content} service="workforce" />;
  if (page === 'travel') return <ServicePage locale={locale} content={content} service="travel" />;
  if (page === 'about') return <AboutPage locale={locale} content={content} />;
  if (page === 'contact') return <ContactPage locale={locale} content={content} />;
  if (page === 'privacy' || page === 'terms') return <LegalPage locale={locale} content={content} page={page} />;
  notFound();
}
