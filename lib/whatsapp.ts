import { BUSINESS, type Locale, type ServiceKind } from '@/config/business';

export interface WorkforceValues {
  fullName?: string;
  company?: string;
  phone?: string;
  email?: string;
  emirate?: string;
  industry?: string;
  roles?: string;
  count?: string | number;
  startDate?: string;
  duration?: string;
  additionalRequirements?: string;
  preferredContact?: string;
}

export interface TravelValues {
  fullName?: string;
  phone?: string;
  email?: string;
  origin?: string;
  destination?: string;
  departureDate?: string;
  returnDate?: string;
  adults?: string | number;
  children?: string | number;
  tripType?: string;
  support?: string;
  budget?: string;
  notes?: string;
  preferredContact?: string;
}

export interface GeneralValues {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
  preferredContact?: string;
}

export interface WhatsAppRequest {
  service: ServiceKind;
  locale: Locale;
  values?: WorkforceValues | TravelValues | GeneralValues;
  number?: string;
}

export function normalizeWhatsAppNumber(value: string): string {
  return value.replace(/\D/g, '');
}

function clean(value: unknown, maxLength = 120): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[<>\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function preferredContactLabel(value: unknown, locale: Locale): string {
  const contact = clean(value);
  if (!contact) return '';
  const labels: Record<string, Record<Locale, string>> = {
    whatsapp: { en: 'WhatsApp', ar: 'واتساب' },
    phone: { en: 'Phone call', ar: 'اتصال هاتفي' },
    email: { en: 'Email', ar: 'البريد الإلكتروني' },
  };
  return labels[contact]?.[locale] ?? contact;
}

function hasValues(values: object | undefined): boolean {
  return Boolean(values && Object.values(values).some((value) => clean(value) !== ''));
}

export function buildWhatsAppMessage({ service, locale, values }: Omit<WhatsAppRequest, 'number'>): string {
  if (service === 'general') {
    if (!hasValues(values)) {
      return locale === 'ar'
        ? 'مرحباً فريق AL WADI ZHOUR، أرغب في معرفة المزيد عن خدماتكم.'
        : 'Hello AL WADI ZHOUR, I would like to know more about your services.';
    }
    const general = values as GeneralValues;
    const rows = locale === 'ar'
      ? [
          'مرحباً فريق AL WADI ZHOUR، لدي استفسار عام.',
          clean(general.fullName) && `الاسم: ${clean(general.fullName)}`,
          clean(general.phone) && `الهاتف: ${clean(general.phone)}`,
          clean(general.email) && `البريد الإلكتروني: ${clean(general.email)}`,
          clean(general.message, 500) && `الرسالة: ${clean(general.message, 500)}`,
          preferredContactLabel(general.preferredContact, locale) && `طريقة التواصل المفضلة: ${preferredContactLabel(general.preferredContact, locale)}`,
          'يرجى التواصل معي لتوضيح الخطوة المناسبة.',
        ]
      : [
          'Hello AL WADI ZHOUR, I have a general enquiry.',
          clean(general.fullName) && `Name: ${clean(general.fullName)}`,
          clean(general.phone) && `Phone: ${clean(general.phone)}`,
          clean(general.email) && `Email: ${clean(general.email)}`,
          clean(general.message, 500) && `Message: ${clean(general.message, 500)}`,
          preferredContactLabel(general.preferredContact, locale) && `Preferred contact: ${preferredContactLabel(general.preferredContact, locale)}`,
          'Please contact me to discuss the appropriate next step.',
        ];
    return rows.filter(Boolean).join('\n');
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
          clean(workforce.fullName) && `الاسم: ${clean(workforce.fullName)}`,
          clean(workforce.company) && `الشركة: ${clean(workforce.company)}`,
          clean(workforce.phone) && `الهاتف: ${clean(workforce.phone)}`,
          clean(workforce.email) && `البريد الإلكتروني: ${clean(workforce.email)}`,
          clean(workforce.emirate) && `الإمارة: ${clean(workforce.emirate)}`,
          clean(workforce.industry) && `القطاع أو بيئة العمل: ${clean(workforce.industry)}`,
          clean(workforce.roles) && `الأدوار المطلوبة: ${clean(workforce.roles)}`,
          clean(workforce.count) && `العدد التقريبي: ${clean(workforce.count)}`,
          clean(workforce.startDate) && `تاريخ البدء المفضل: ${clean(workforce.startDate)}`,
          clean(workforce.duration) && `المدة: ${clean(workforce.duration)}`,
          clean(workforce.additionalRequirements, 500) && `متطلبات إضافية: ${clean(workforce.additionalRequirements, 500)}`,
          preferredContactLabel(workforce.preferredContact, locale) && `طريقة التواصل المفضلة: ${preferredContactLabel(workforce.preferredContact, locale)}`,
          'يرجى التواصل معي لتوضيح الخطوة المناسبة.',
        ]
      : [
          'Hello AL WADI ZHOUR, I need workforce support.',
          clean(workforce.fullName) && `Name: ${clean(workforce.fullName)}`,
          clean(workforce.company) && `Company: ${clean(workforce.company)}`,
          clean(workforce.phone) && `Phone: ${clean(workforce.phone)}`,
          clean(workforce.email) && `Email: ${clean(workforce.email)}`,
          clean(workforce.emirate) && `Emirate: ${clean(workforce.emirate)}`,
          clean(workforce.industry) && `Industry or work setting: ${clean(workforce.industry)}`,
          clean(workforce.roles) && `Required roles: ${clean(workforce.roles)}`,
          clean(workforce.count) && `Approximate number: ${clean(workforce.count)}`,
          clean(workforce.startDate) && `Preferred start date: ${clean(workforce.startDate)}`,
          clean(workforce.duration) && `Duration: ${clean(workforce.duration)}`,
          clean(workforce.additionalRequirements, 500) && `Additional requirements: ${clean(workforce.additionalRequirements, 500)}`,
          preferredContactLabel(workforce.preferredContact, locale) && `Preferred contact: ${preferredContactLabel(workforce.preferredContact, locale)}`,
          'Please contact me to discuss the appropriate next step.',
        ];
    return rows.filter(Boolean).join('\n');
  }

  if (!hasValues(values)) {
    return locale === 'ar'
      ? 'مرحباً فريق AL WADI ZHOUR، لدي استفسار بشأن السفر. يرجى التواصل معي لتوضيح الخطوة المناسبة.'
      : 'Hello AL WADI ZHOUR, I would like help planning a trip. Please contact me.';
  }
  const travel = values as TravelValues;
  const rows = locale === 'ar'
    ? [
        'مرحباً فريق AL WADI ZHOUR، لدي استفسار عن دعم السفر.',
        clean(travel.fullName) && `الاسم: ${clean(travel.fullName)}`,
        clean(travel.phone) && `الهاتف: ${clean(travel.phone)}`,
        clean(travel.email) && `البريد الإلكتروني: ${clean(travel.email)}`,
        clean(travel.origin) && `نقطة الانطلاق: ${clean(travel.origin)}`,
        clean(travel.destination) && `الوجهة: ${clean(travel.destination)}`,
        clean(travel.departureDate) && `تاريخ المغادرة: ${clean(travel.departureDate)}`,
        clean(travel.returnDate) && `تاريخ العودة: ${clean(travel.returnDate)}`,
        clean(travel.adults) && `البالغون: ${clean(travel.adults)}`,
        clean(travel.children) && `الأطفال: ${clean(travel.children)}`,
        clean(travel.tripType) && `نوع الرحلة: ${clean(travel.tripType)}`,
        clean(travel.support) && `الدعم المطلوب: ${clean(travel.support)}`,
        clean(travel.budget) && `الميزانية التقريبية: ${clean(travel.budget)}`,
        clean(travel.notes, 500) && `ملاحظات: ${clean(travel.notes, 500)}`,
        preferredContactLabel(travel.preferredContact, locale) && `طريقة التواصل المفضلة: ${preferredContactLabel(travel.preferredContact, locale)}`,
        'أفهم أن هذه الرسالة لا تؤكد حجزاً أو سعراً. يرجى توضيح الخطوة التالية.',
      ]
    : [
        'Hello AL WADI ZHOUR, I would like help planning a trip.',
        clean(travel.fullName) && `Name: ${clean(travel.fullName)}`,
        clean(travel.phone) && `Phone: ${clean(travel.phone)}`,
        clean(travel.email) && `Email: ${clean(travel.email)}`,
        clean(travel.origin) && `Origin: ${clean(travel.origin)}`,
        clean(travel.destination) && `Destination: ${clean(travel.destination)}`,
        clean(travel.departureDate) && `Departure: ${clean(travel.departureDate)}`,
        clean(travel.returnDate) && `Return: ${clean(travel.returnDate)}`,
        clean(travel.adults) && `Adults: ${clean(travel.adults)}`,
        clean(travel.children) && `Children: ${clean(travel.children)}`,
        clean(travel.tripType) && `Trip type: ${clean(travel.tripType)}`,
        clean(travel.support) && `Requested support: ${clean(travel.support)}`,
        clean(travel.budget) && `Approximate budget: ${clean(travel.budget)}`,
        clean(travel.notes, 500) && `Notes: ${clean(travel.notes, 500)}`,
        preferredContactLabel(travel.preferredContact, locale) && `Preferred contact: ${preferredContactLabel(travel.preferredContact, locale)}`,
        'I understand this message does not confirm a booking or price. Please contact me.',
      ];
  return rows.filter(Boolean).join('\n');
}

export function buildWhatsAppUrl(request: WhatsAppRequest): string {
  const number = normalizeWhatsAppNumber(request.number ?? BUSINESS.whatsappNumber);
  const message = buildWhatsAppMessage(request);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
