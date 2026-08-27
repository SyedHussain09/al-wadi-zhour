import type { Metadata } from 'next';
import { IS_PUBLIC_LAUNCH } from '@/config/deployment';
import '../globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://alwadizhourconsultancy.com'),
  title: 'AL WADI ZHOUR',
  description: 'Workforce consultancy and travel enquiry support across the UAE.',
  robots: IS_PUBLIC_LAUNCH ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { canonical: '/', languages: { 'en-AE': '/en', 'ar-AE': '/ar', 'x-default': '/' } },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  openGraph: {
    type: 'website',
    siteName: 'AL WADI ZHOUR',
    url: '/',
    title: 'AL WADI ZHOUR',
    description: 'Workforce consultancy and travel enquiry support across the UAE.',
    images: [{ url: '/images/og-en.png', width: 1200, height: 630, alt: 'AL WADI ZHOUR' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og-en.png'] },
};

export default function EntryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
