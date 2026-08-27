import { ar } from './ar';
import { en } from './en';
import type { SiteContent } from './types';
import type { Locale } from '@/config/business';

export const CONTENT: Record<Locale, SiteContent> = { en, ar };

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'ar';
}
