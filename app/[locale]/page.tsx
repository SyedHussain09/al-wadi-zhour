import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CONTENT, isLocale } from '@/content';
import { HomePage } from '@/components/HomePage';
import { buildMetadata } from '@/lib/metadata';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata({
    locale,
    title: locale === 'ar' ? 'AL WADI ZHOUR | دعم القوى العاملة والسفر في الإمارات' : 'AL WADI ZHOUR | Workforce and Travel Support Across the UAE',
    description: CONTENT[locale].home.intro,
  });
}

export default async function LocalizedHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomePage locale={locale} content={CONTENT[locale]} />;
}
