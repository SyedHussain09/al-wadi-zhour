'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { type MouseEvent, useMemo } from 'react';
import type { Locale } from '@/config/business';
import { pairedLocalePath } from '@/lib/routes';
import { trackSafeEvent } from '@/lib/analytics';

export function FooterLanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const otherLocale: Locale = locale === 'en' ? 'ar' : 'en';
  const href = useMemo(() => {
    const safe = new URLSearchParams();
    searchParams.forEach((value, key) => {
      if (key === 'service' || key === 'ref' || key.startsWith('utm_')) safe.append(key, value);
    });
    const query = safe.toString();
    return `${pairedLocalePath(pathname, otherLocale)}${query ? `?${query}` : ''}`;
  }, [otherLocale, pathname, searchParams]);

  return (
    <a
      href={href}
      lang={otherLocale}
      hrefLang={otherLocale}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        if (window.location.hash) event.currentTarget.href = `${href}${window.location.hash}`;
        window.localStorage.setItem('preferred_locale', otherLocale);
        document.cookie = `preferred_locale=${otherLocale}; path=/; max-age=31536000; samesite=lax`;
        trackSafeEvent('language_switched', { locale, pagePath: pathname });
      }}
    >
      {label}
    </a>
  );
}
