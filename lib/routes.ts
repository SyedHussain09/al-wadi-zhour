import type { Locale } from '@/config/business';

export const PAGE_SLUGS = ['manpower', 'travel', 'about', 'contact', 'privacy', 'terms'] as const;
export type PageSlug = (typeof PAGE_SLUGS)[number];

export function isPageSlug(value: string): value is PageSlug {
  return PAGE_SLUGS.includes(value as PageSlug);
}

export function localePath(locale: Locale, slug?: PageSlug): string {
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}

export function pairedLocalePath(pathname: string, nextLocale: Locale): string {
  if (/^\/(en|ar)(\/|$)/.test(pathname)) {
    return pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${nextLocale}`);
  }
  return `/${nextLocale}`;
}
