import { BUSINESS, type Locale, type ServiceKind } from '@/config/business';

export interface WorkforceValues {
  emirate?: string;
  role?: string;
  count?: string | number;
  startDate?: string;
}

export interface TravelValues {
  origin?: string;
  destination?: string;
  travellers?: string | number;
  dates?: string;
  support?: string;
}

export interface WhatsAppRequest {
  service: ServiceKind;
  locale: Locale;
  values?: WorkforceValues | TravelValues;
  number?: string;
}

export function normalizeWhatsAppNumber(value: string): string {
  return value.replace(/\D/g, '');
}

function clean(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[<>\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);
}

function hasValues(values: object | undefined): boolean {
  return Boolean(values && Object.values(values).some((value) => clean(value) !== ''));
}

export function buildWhatsAppMessage({ service, locale, values }: Omit<WhatsAppRequest, 'number'>): string {
  if (service === 'general') {
    return locale === 'ar'
      ? 'مرحباً فريق AL WADI ZHOUR، أرغب في معرفة المزيد عن خدماتكم.'
      : 'Hello AL WADI ZHOUR, I would like to know more about your services.';
  }

  if (service === 'workforce') {
    if (!hasValues(values)) {
      return locale === 'ar'
        ? 'مرحباً فريق AL WADI ZHOUR، أحتاج إلى دعم للقوى العاملة. يرجى التواصل معي.'
        : 'Hello AL WADI ZHOUR, I need workforce support. Please contact me.';
    }
    const workforce = values as WorkforceValues;
    const rows = locale === 'ar'
      ? [
          'مرحباً فريق AL WADI ZHOUR، لدي استفسار عن دعم القوى العاملة.',
          clean(workforce.emirate) && `الإمارة: ${clean(workforce.emirate)}`,
          clean(workforce.role) && `القطاع أو الدور: ${clean(workforce.role)}`,
          clean(workforce.count) && `العدد التقريبي: ${clean(workforce.count)}`,
          clean(workforce.startDate) && `تاريخ البدء المفضل: ${clean(workforce.startDate)}`,
          'يرجى التواصل معي لتوضيح الخطوة المناسبة.',
        ]
      : [
          'Hello AL WADI ZHOUR, I need workforce support.',
          clean(workforce.emirate) && `Emirate: ${clean(workforce.emirate)}`,
          clean(workforce.role) && `Industry or role: ${clean(workforce.role)}`,
          clean(workforce.count) && `Approximate number: ${clean(workforce.count)}`,
          clean(workforce.startDate) && `Preferred start date: ${clean(workforce.startDate)}`,
          'Please contact me to discuss the appropriate next step.',
        ];
    return rows.filter(Boolean).join('\n');
  }

  if (!hasValues(values)) {
    return locale === 'ar'
      ? 'مرحباً فريق AL WADI ZHOUR، أرغب في المساعدة لتخطيط رحلة. يرجى التواصل معي.'
      : 'Hello AL WADI ZHOUR, I would like help planning a trip. Please contact me.';
  }
  const travel = values as TravelValues;
  const rows = locale === 'ar'
    ? [
        'مرحباً فريق AL WADI ZHOUR، لدي استفسار عن دعم السفر.',
        clean(travel.origin) && `نقطة الانطلاق: ${clean(travel.origin)}`,
        clean(travel.destination) && `الوجهة: ${clean(travel.destination)}`,
        clean(travel.travellers) && `عدد المسافرين: ${clean(travel.travellers)}`,
        clean(travel.dates) && `التواريخ: ${clean(travel.dates)}`,
        clean(travel.support) && `الدعم المطلوب: ${clean(travel.support)}`,
        'أفهم أن هذه الرسالة لا تؤكد حجزاً أو سعراً. يرجى توضيح الخطوة التالية.',
      ]
    : [
        'Hello AL WADI ZHOUR, I would like help planning a trip.',
        clean(travel.origin) && `Origin: ${clean(travel.origin)}`,
        clean(travel.destination) && `Destination: ${clean(travel.destination)}`,
        clean(travel.travellers) && `Travellers: ${clean(travel.travellers)}`,
        clean(travel.dates) && `Dates: ${clean(travel.dates)}`,
        clean(travel.support) && `Requested support: ${clean(travel.support)}`,
        'I understand this message does not confirm a booking or price. Please contact me.',
      ];
  return rows.filter(Boolean).join('\n');
}

export function buildWhatsAppUrl(request: WhatsAppRequest): string {
  const number = normalizeWhatsAppNumber(request.number ?? BUSINESS.whatsappNumber);
  const message = buildWhatsAppMessage(request);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
