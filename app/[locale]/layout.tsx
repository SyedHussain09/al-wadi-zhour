import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { BUSINESS } from '@/config/business';
import { IS_PUBLIC_LAUNCH } from '@/config/deployment';
import { CONTENT, isLocale } from '@/content';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { WhatsAppLauncher } from '@/components/WhatsAppLauncher';
import { MotionObserver } from '@/components/MotionObserver';
import { StructuredData } from '@/components/StructuredData';
import '../globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.domain),
  applicationName: BUSINESS.brandName,
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  manifest: '/manifest.webmanifest',
  robots: IS_PUBLIC_LAUNCH ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FBF8F1',
  colorScheme: 'light',
};

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale = value;
  const content = CONTENT[locale];
  return (
    <html lang={locale} dir={content.direction}>
      <body className={`locale-${locale}`}>
        <Suspense fallback={<div className="header-fallback" />}><SiteHeader locale={locale} content={content} /></Suspense>
        <main id="main-content" tabIndex={-1} data-page-content data-inert-when-menu>{children}</main>
        <SiteFooter locale={locale} content={content} />
        <WhatsAppLauncher locale={locale} content={content} />
        <MotionObserver />
        <StructuredData />
      </body>
    </html>
  );
}
