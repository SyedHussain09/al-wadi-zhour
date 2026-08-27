import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://alwadizhourconsultancy.com'),
  title: 'AL WADI ZHOUR',
  description: 'Workforce consultancy and travel enquiry support across the UAE.',
  alternates: { canonical: '/', languages: { 'en-AE': '/en', 'ar-AE': '/ar', 'x-default': '/' } },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
};

export default function EntryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
