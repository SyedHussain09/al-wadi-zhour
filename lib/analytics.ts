'use client';

import type { Locale, ServiceKind } from '@/config/business';

export type SafeEventName =
  | 'service_path_selected'
  | 'manpower_cta_clicked'
  | 'travel_cta_clicked'
  | 'whatsapp_clicked'
  | 'phone_clicked'
  | 'email_clicked'
  | 'contact_form_started'
  | 'contact_form_validation_error'
  | 'contact_form_completed'
  | 'language_switched'
  | 'testimonial_manually_changed'
  | 'faq_opened';

export interface SafeEventDetail {
  locale: Locale;
  service?: ServiceKind;
  pagePath?: string;
}

export function trackSafeEvent(name: SafeEventName, detail: SafeEventDetail): void {
  if (typeof window === 'undefined' || window.localStorage.getItem('analytics_consent') !== 'granted') return;
  window.dispatchEvent(new CustomEvent('alwadi:analytics', { detail: { name, ...detail } }));
}
