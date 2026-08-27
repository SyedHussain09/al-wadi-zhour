'use client';

import type { Locale } from '@/config/business';

export function LanguageChoices() {
  const remember = (locale: Locale) => {
    window.localStorage.setItem('preferred_locale', locale);
    document.cookie = `preferred_locale=${locale}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <div>
      <a href="/en" onClick={() => remember('en')}>Continue in English <b aria-hidden="true">↗</b></a>
      <a href="/ar" lang="ar" onClick={() => remember('ar')}>المتابعة بالعربية <b aria-hidden="true">↖</b></a>
    </div>
  );
}
