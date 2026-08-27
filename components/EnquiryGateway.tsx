'use client';

import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { BUSINESS, type Locale, type ServiceKind } from '@/config/business';
import type { SiteContent } from '@/content/types';
import {
  buildWhatsAppUrl,
  type GeneralValues,
  type TravelValues,
  type WorkforceValues,
} from '@/lib/whatsapp';
import { trackSafeEvent } from '@/lib/analytics';
import { sequenceNumber } from '@/lib/locale';

interface EnquiryGatewayProps {
  locale: Locale;
  content: SiteContent;
  defaultService?: ServiceKind;
}

const SERVICE_ORDER: ServiceKind[] = ['workforce', 'travel', 'general'];
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

function normalizeDigits(value: string) {
  return value.replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));
}

function todayIso() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function EnquiryGateway({ locale, content, defaultService = 'workforce' }: EnquiryGatewayProps) {
  const [service, setService] = useState<ServiceKind>(defaultService);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyUrl, setReadyUrl] = useState('');
  const [status, setStatus] = useState('');
  const [hydrated, setHydrated] = useState(false);
  const started = useRef(false);
  const errorRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get('service');
    const frame = window.requestAnimationFrame(() => {
      setHydrated(true);
      if (requestedService === 'workforce' || requestedService === 'travel' || requestedService === 'general') {
        setService(requestedService);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const emirates = BUSINESS.coverage[locale];
  const arrow = locale === 'ar' ? '↖' : '↗';
  const optionLabel = (value: ServiceKind) => value === 'workforce'
    ? content.enquiry.workforce
    : value === 'travel'
      ? content.enquiry.travel
      : content.enquiry.general;

  function update(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      if (name === 'phone' || name === 'email') delete next.preferredContact;
      if (name === 'departureDate') delete next.returnDate;
      return next;
    });
    setReadyUrl('');
    setStatus('');
    if (!started.current) {
      started.current = true;
      trackSafeEvent('contact_form_started', { locale, service, pagePath: window.location.pathname });
    }
  }

  function chooseService(next: ServiceKind) {
    setService(next);
    setErrors({});
    setReadyUrl('');
    setStatus('');
    trackSafeEvent('service_path_selected', { locale, service: next, pagePath: window.location.pathname });
  }

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;
    const visualNext = locale === 'ar' ? -1 : 1;
    if (event.key === 'ArrowRight') nextIndex = (index + visualNext + SERVICE_ORDER.length) % SERVICE_ORDER.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - visualNext + SERVICE_ORDER.length) % SERVICE_ORDER.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = SERVICE_ORDER.length - 1;
    else return;
    event.preventDefault();
    chooseService(SERVICE_ORDER[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hydrated) return;
    const nextErrors: Record<string, string> = {};
    const required = (name: string) => {
      if (!values[name]?.trim()) nextErrors[name] = content.enquiry.required;
    };

    required('fullName');
    if (service === 'workforce') {
      required('emirate');
      required('roles');
      required('count');
      const count = normalizeDigits(values.count ?? '');
      if (count && (!/^\d+$/.test(count) || Number(count) < 1 || Number(count) > 999)) nextErrors.count = content.enquiry.countRange;
    }
    if (service === 'travel') {
      required('origin');
      required('destination');
      required('adults');
      const adults = normalizeDigits(values.adults ?? '');
      const children = normalizeDigits(values.children ?? '');
      if (adults && (!/^\d+$/.test(adults) || Number(adults) < 1 || Number(adults) > 99)) nextErrors.adults = content.enquiry.adultsRange;
      if (children && (!/^\d+$/.test(children) || Number(children) < 0 || Number(children) > 99)) nextErrors.children = content.enquiry.childrenRange;
      const today = todayIso();
      if (values.departureDate && values.departureDate < today) nextErrors.departureDate = content.enquiry.datePast;
      if (values.returnDate && values.returnDate < today) nextErrors.returnDate = content.enquiry.datePast;
      if (values.returnDate && values.departureDate && values.returnDate < values.departureDate) nextErrors.returnDate = content.enquiry.dateOrder;
    }
    if (service === 'general') required('message');

    const phone = normalizeDigits(values.phone?.trim() ?? '');
    const email = values.email?.trim() ?? '';
    if (!phone && !email) nextErrors.phone = content.enquiry.contactRequired;
    if (phone && !/^[+\d][\d\s().]{6,21}$/.test(phone)) nextErrors.phone = content.enquiry.invalidPhone;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = content.enquiry.invalidEmail;
    if (values.preferredContact === 'email' && !email) nextErrors.preferredContact = content.enquiry.contactRequired;
    if ((values.preferredContact === 'whatsapp' || values.preferredContact === 'phone') && !phone) nextErrors.preferredContact = content.enquiry.contactRequired;

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setStatus('');
      trackSafeEvent('contact_form_validation_error', { locale, service, pagePath: window.location.pathname });
      window.setTimeout(() => errorRef.current?.focus(), 0);
      return;
    }

    const shared = {
      fullName: values.fullName,
      phone,
      email: values.email,
      preferredContact: values.preferredContact,
    };
    let serviceValues: WorkforceValues | TravelValues | GeneralValues;
    if (service === 'workforce') {
      serviceValues = {
        ...shared,
        company: values.company,
        emirate: values.emirate,
        industry: values.industry,
        roles: values.roles,
        count: normalizeDigits(values.count ?? ''),
        startDate: values.startDate,
        duration: values.duration,
        additionalRequirements: values.additionalRequirements,
      };
    } else if (service === 'travel') {
      serviceValues = {
        ...shared,
        origin: values.origin,
        destination: values.destination,
        departureDate: values.departureDate,
        returnDate: values.returnDate,
        adults: normalizeDigits(values.adults ?? ''),
        children: normalizeDigits(values.children ?? ''),
        tripType: values.tripType,
        support: values.support,
        budget: values.budget,
        notes: values.notes,
      };
    } else {
      serviceValues = { ...shared, message: values.message };
    }

    const url = buildWhatsAppUrl({ service, locale, values: serviceValues });
    setReadyUrl(url);
    setStatus(content.enquiry.status);
    trackSafeEvent('contact_form_completed', { locale, service, pagePath: window.location.pathname });
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (opened) {
      opened.opener = null;
      trackSafeEvent('whatsapp_clicked', { locale, service, pagePath: window.location.pathname });
    }
  }

  const fieldError = (name: string) => errors[name]
    ? <span className="field-error" id={`${service}-${name}-error`}>{errors[name]}</span>
    : null;
  const describedBy = (name: string, hint?: string) => {
    const ids = [hint, errors[name] ? `${service}-${name}-error` : ''].filter(Boolean);
    return ids.length ? ids.join(' ') : undefined;
  };
  const optional = <small>{content.enquiry.optional}</small>;
  const requiredMark = <small className="required-mark">{content.enquiry.requiredLabel}</small>;
  const contactGuidanceId = `${service}-contact-guidance`;
  const fallbackWhatsApp = buildWhatsAppUrl({ service: 'general', locale });

  return (
    <div className="enquiry-gateway">
      <div className="enquiry-tabs" role="tablist" aria-label={content.enquiry.tabsLabel}>
        {SERVICE_ORDER.map((item, index) => (
          <button
            key={item}
            ref={(node) => { tabRefs.current[index] = node; }}
            type="button"
            role="tab"
            id={`enquiry-tab-${item}`}
            aria-selected={service === item}
            aria-controls="enquiry-panel"
            tabIndex={service === item ? 0 : -1}
            onClick={() => chooseService(item)}
            onKeyDown={(event) => moveTab(event, index)}
          >
            <span aria-hidden="true">{sequenceNumber(locale, index + 1)}</span>
            {optionLabel(item)}
          </button>
        ))}
      </div>

      <div id="enquiry-panel" role="tabpanel" aria-labelledby={`enquiry-tab-${service}`} className={`enquiry-panel service-${service}`}>
        <noscript><p className="form-status"><a href={fallbackWhatsApp}>{content.nav.whatsapp}</a></p></noscript>
        <form onSubmit={submit} noValidate inert={!hydrated} aria-busy={!hydrated}>
          {Object.keys(errors).length > 0 && (
            <div ref={errorRef} className="error-summary" role="alert" tabIndex={-1}>{content.enquiry.required}</div>
          )}

          <div className="field-grid">
            <label>
              <span>{content.enquiry.fullName} {requiredMark}</span>
              <input name="fullName" required aria-required="true" value={values.fullName ?? ''} onChange={(event) => update('fullName', event.target.value)} maxLength={100} autoComplete="name" aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy('fullName')} />
              {fieldError('fullName')}
            </label>

            {service === 'workforce' && (
              <>
                <label>
                  <span>{content.enquiry.emirate} {requiredMark}</span>
                  <select name="emirate" required aria-required="true" value={values.emirate ?? ''} onChange={(event) => update('emirate', event.target.value)} aria-invalid={Boolean(errors.emirate)} aria-describedby={describedBy('emirate')}>
                    <option value="">{content.enquiry.choose}</option>
                    {emirates.map((emirate) => <option key={emirate} value={emirate}>{emirate}</option>)}
                  </select>
                  {fieldError('emirate')}
                </label>
                <label>
                  <span>{content.enquiry.roles} {requiredMark}</span>
                  <input name="roles" required aria-required="true" value={values.roles ?? ''} onChange={(event) => update('roles', event.target.value)} maxLength={120} autoComplete="organization-title" aria-invalid={Boolean(errors.roles)} aria-describedby={describedBy('roles')} />
                  {fieldError('roles')}
                </label>
                <label>
                  <span>{content.enquiry.count} {requiredMark}</span>
                  <input name="count" type="text" inputMode="numeric" pattern="[0-9٠-٩]*" maxLength={3} required aria-required="true" value={values.count ?? ''} onChange={(event) => update('count', event.target.value)} aria-invalid={Boolean(errors.count)} aria-describedby={describedBy('count')} />
                  {fieldError('count')}
                </label>
              </>
            )}

            {service === 'travel' && (
              <>
                <label>
                  <span>{content.enquiry.origin} {requiredMark}</span>
                  <input name="origin" required aria-required="true" value={values.origin ?? ''} onChange={(event) => update('origin', event.target.value)} maxLength={100} autoComplete="address-level2" aria-invalid={Boolean(errors.origin)} aria-describedby={describedBy('origin')} />
                  {fieldError('origin')}
                </label>
                <label>
                  <span>{content.enquiry.destination} {requiredMark}</span>
                  <input name="destination" required aria-required="true" value={values.destination ?? ''} onChange={(event) => update('destination', event.target.value)} maxLength={100} aria-invalid={Boolean(errors.destination)} aria-describedby={describedBy('destination')} />
                  {fieldError('destination')}
                </label>
                <label>
                  <span>{content.enquiry.adults} {requiredMark}</span>
                  <input name="adults" type="text" inputMode="numeric" pattern="[0-9٠-٩]*" maxLength={2} required aria-required="true" value={values.adults ?? ''} onChange={(event) => update('adults', event.target.value)} aria-invalid={Boolean(errors.adults)} aria-describedby={describedBy('adults')} />
                  {fieldError('adults')}
                </label>
              </>
            )}

            {service === 'general' && (
              <label className="wide-field">
                <span>{content.enquiry.message} {requiredMark}</span>
                <textarea name="message" required aria-required="true" rows={4} value={values.message ?? ''} onChange={(event) => update('message', event.target.value)} maxLength={500} aria-invalid={Boolean(errors.message)} aria-describedby={describedBy('message')} />
                {fieldError('message')}
              </label>
            )}

            <p className="contact-guidance wide-field" id={contactGuidanceId}>{content.enquiry.contactChoice}</p>
            <label>
              <span>{content.enquiry.phone}</span>
              <input name="phone" dir="ltr" type="tel" value={values.phone ?? ''} onChange={(event) => update('phone', event.target.value)} maxLength={24} autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy('phone', contactGuidanceId)} />
              {fieldError('phone')}
            </label>
            <label>
              <span>{content.enquiry.email}</span>
              <input name="email" dir="ltr" type="email" value={values.email ?? ''} onChange={(event) => update('email', event.target.value)} maxLength={120} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('email', contactGuidanceId)} />
              {fieldError('email')}
            </label>
            <label className="wide-field">
              <span>{content.enquiry.preferredContact} {optional}</span>
              <select name="preferredContact" value={values.preferredContact ?? ''} onChange={(event) => update('preferredContact', event.target.value)} aria-invalid={Boolean(errors.preferredContact)} aria-describedby={describedBy('preferredContact')}>
                <option value="">{content.enquiry.choose}</option>
                <option value="whatsapp">{content.enquiry.contactWhatsApp}</option>
                <option value="phone">{content.enquiry.contactPhone}</option>
                <option value="email">{content.enquiry.contactEmail}</option>
              </select>
              {fieldError('preferredContact')}
            </label>
          </div>

          {service !== 'general' && (
            <details className="more-fields">
              <summary><span>{content.enquiry.moreDetails}</span><small>{content.enquiry.optional}</small></summary>
              <div className="field-grid">
                {service === 'workforce' ? (
                  <>
                    <label><span>{content.enquiry.company}</span><input name="company" value={values.company ?? ''} onChange={(event) => update('company', event.target.value)} maxLength={120} autoComplete="organization" /></label>
                    <label><span>{content.enquiry.industry}</span><input name="industry" value={values.industry ?? ''} onChange={(event) => update('industry', event.target.value)} maxLength={120} /></label>
                    <label><span>{content.enquiry.startDate}</span><input name="startDate" type="date" value={values.startDate ?? ''} onChange={(event) => update('startDate', event.target.value)} /></label>
                    <label><span>{content.enquiry.duration}</span><input name="duration" value={values.duration ?? ''} onChange={(event) => update('duration', event.target.value)} maxLength={80} /></label>
                    <label className="wide-field"><span>{content.enquiry.additionalRequirements}</span><textarea name="additionalRequirements" rows={4} value={values.additionalRequirements ?? ''} onChange={(event) => update('additionalRequirements', event.target.value)} maxLength={500} /></label>
                  </>
                ) : (
                  <>
                    <label><span>{content.enquiry.departureDate}</span><input name="departureDate" type="date" value={values.departureDate ?? ''} onChange={(event) => update('departureDate', event.target.value)} aria-invalid={Boolean(errors.departureDate)} aria-describedby={describedBy('departureDate')} />{fieldError('departureDate')}</label>
                    <label><span>{content.enquiry.returnDate}</span><input name="returnDate" type="date" value={values.returnDate ?? ''} onChange={(event) => update('returnDate', event.target.value)} aria-invalid={Boolean(errors.returnDate)} aria-describedby={describedBy('returnDate')} />{fieldError('returnDate')}</label>
                    <label><span>{content.enquiry.children}</span><input name="children" type="text" inputMode="numeric" pattern="[0-9٠-٩]*" maxLength={2} value={values.children ?? ''} onChange={(event) => update('children', event.target.value)} aria-invalid={Boolean(errors.children)} aria-describedby={describedBy('children')} />{fieldError('children')}</label>
                    <label>
                      <span>{content.enquiry.tripType}</span>
                      <select name="tripType" value={values.tripType ?? ''} onChange={(event) => update('tripType', event.target.value)}>
                        <option value="">{content.enquiry.choose}</option>
                        {(locale === 'ar' ? ['ذهاب فقط', 'ذهاب وعودة', 'مدن متعددة', 'مرن'] : ['One way', 'Return', 'Multiple cities', 'Flexible']).map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                    </label>
                    <label>
                      <span>{content.enquiry.support}</span>
                      <select name="support" value={values.support ?? ''} onChange={(event) => update('support', event.target.value)}>
                        <option value="">{content.enquiry.choose}</option>
                        {(locale === 'ar'
                          ? ['مراجعة استفسار السفر', 'مناقشة المسار والتاريخ', 'مناقشة معلومات الإقامة', 'مناقشة النقل من المطار', 'مناقشة رحلة عائلية', 'مناقشة رحلة عمل']
                          : ['Travel enquiry review', 'Route and date discussion', 'Stay information discussion', 'Airport transport discussion', 'Family journey discussion', 'Business journey discussion']).map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                    </label>
                    <label><span>{content.enquiry.budget}</span><input name="budget" value={values.budget ?? ''} onChange={(event) => update('budget', event.target.value)} maxLength={80} /></label>
                    <label className="wide-field"><span>{content.enquiry.notes}</span><textarea name="notes" rows={4} value={values.notes ?? ''} onChange={(event) => update('notes', event.target.value)} maxLength={500} /></label>
                  </>
                )}
              </div>
            </details>
          )}

          <div className="enquiry-submit">
            <p>{content.common.externalWhatsApp}</p>
            <button className={`button ${service === 'travel' ? 'button-blue' : 'button-emerald'}`} type="submit" disabled={!hydrated}>{content.enquiry.continue}<span aria-hidden="true">{arrow}</span></button>
          </div>
          {status && (
            <p className="form-status" role="status">
              {status}{' '}
              {readyUrl && <a href={readyUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackSafeEvent('whatsapp_clicked', { locale, service, pagePath: window.location.pathname })}>{content.enquiry.continue}</a>}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
