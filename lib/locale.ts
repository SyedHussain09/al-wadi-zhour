import type { Locale } from '@/config/business';

const ARABIC_DIGITS: Record<string, string> = {
  '0': '٠', '1': '١', '2': '٢', '3': '٣', '4': '٤',
  '5': '٥', '6': '٦', '7': '٧', '8': '٨', '9': '٩',
};

export function sequenceNumber(locale: Locale, value: number, length = 2): string {
  const number = String(value).padStart(length, '0');
  return locale === 'ar' ? number.replace(/\d/g, (digit) => ARABIC_DIGITS[digit]) : number;
}
