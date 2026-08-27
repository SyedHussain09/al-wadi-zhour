'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { BUSINESS, type Locale, type ServiceKind } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { buildWhatsAppUrl, type TravelValues, type WorkforceValues } from '@/lib/whatsapp';
import { trackSafeEvent } from '@/lib/analytics';

interface EnquiryGatewayProps {
  locale: Locale;
  content: SiteContent;
  defaultService?: ServiceKind;
}

export function EnquiryGateway({ locale, content, defaultService = 'workforce' }: EnquiryGatewayProps) {
  const [service, setService] = useState<ServiceKind>(defaultService);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyUrl, setReadyUrl] = useState('');
  const [status, setStatus] = useState('');
  const started = useRef(false);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get('service');
    if (requestedService === 'workforce' || requestedService === 'travel' || requestedService === 'general') {
      const frame = window.requestAnimationFrame(() => setService(requestedService));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  const emirates = BUSINESS.coverage[locale];
  const generalUrl = useMemo(() => buildWhatsAppUrl({ service: 'general', locale }), [locale]);

  function update(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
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

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (service === 'workforce') {
      if (!values.emirate?.trim()) nextErrors.emirate = content.enquiry.required;
      if (!values.role?.trim()) nextErrors.role = content.enquiry.required;
      if (values.count && (!/^\d+$/.test(values.count) || Number(values.count) < 1)) nextErrors.count = content.enquiry.required;
    }
    if (service === 'travel') {
      if (!values.origin?.trim()) nextErrors.origin = content.enquiry.required;
      if (!values.destination?.trim()) nextErrors.destination = content.enquiry.required;
      if (values.travellers && (!/^\d+$/.test(values.travellers) || Number(values.travellers) < 1)) nextErrors.travellers = content.enquiry.required;
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setStatus('');
      trackSafeEvent('contact_form_validation_error', { locale, service, pagePath: window.location.pathname });
      window.setTimeout(() => errorRef.current?.focus(), 0);
      return;
    }

    const serviceValues: WorkforceValues | TravelValues = service === 'workforce'
      ? { emirate: values.emirate, role: values.role, count: values.count, startDate: values.startDate }
      : { origin: values.origin, destination: values.destination, travellers: values.travellers, dates: values.dates, support: values.support };
    const url = buildWhatsAppUrl({ service, locale, values: serviceValues });
    setReadyUrl(url);
    setStatus(content.enquiry.status);
    trackSafeEvent('contact_form_completed', { locale, service, pagePath: window.location.pathname });
    trackSafeEvent('whatsapp_clicked', { locale, service, pagePath: window.location.pathname });
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  const fieldError = (name: string) => errors[name] ? <span className="field-error" id={`${name}-error`}>{errors[name]}</span> : null;

  return (
    <div className="enquiry-gateway">
      <div className="enquiry-tabs" role="tablist" aria-label={content.enquiry.tabsLabel}>
        {(['workforce', 'travel', 'general'] as ServiceKind[]).map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={service === item}
            aria-controls="enquiry-panel"
            onClick={() => chooseService(item)}
          >
            <span aria-hidden="true">{item === 'workforce' ? '01' : item === 'travel' ? '02' : '03'}</span>
            {item === 'workforce' ? content.enquiry.workforce : item === 'travel' ? content.enquiry.travel : content.enquiry.general}
          </button>
        ))}
      </div>

      <div id="enquiry-panel" role="tabpanel" className={`enquiry-panel service-${service}`}>
        {service === 'general' ? (
          <div className="general-enquiry">
            <div>
              <p className="micro-label">{content.enquiry.general}</p>
              <h3>{content.whatsapp.general}</h3>
              <p>{content.common.externalWhatsApp}</p>
            </div>
            <a className="button button-ink" href={generalUrl} target="_blank" rel="noopener noreferrer">{content.enquiry.generalAction}<span aria-hidden="true">↗</span></a>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            {Object.keys(errors).length > 0 && (
              <div ref={errorRef} className="error-summary" role="alert" tabIndex={-1}>{content.enquiry.required}</div>
            )}
            <div className="field-grid">
              {service === 'workforce' ? (
                <>
                  <label>
                    <span>{content.enquiry.emirate}</span>
                    <select name="emirate" value={values.emirate ?? ''} onChange={(event) => update('emirate', event.target.value)} aria-invalid={Boolean(errors.emirate)} aria-describedby={errors.emirate ? 'emirate-error' : undefined}>
                      <option value="">{locale === 'ar' ? 'اختر الإمارة' : 'Choose an Emirate'}</option>
                      {emirates.map((emirate) => <option key={emirate} value={emirate}>{emirate}</option>)}
                    </select>
                    {fieldError('emirate')}
                  </label>
                  <label>
                    <span>{content.enquiry.role}</span>
                    <input name="role" value={values.role ?? ''} onChange={(event) => update('role', event.target.value)} maxLength={120} autoComplete="organization-title" aria-invalid={Boolean(errors.role)} aria-describedby={errors.role ? 'role-error' : undefined} />
                    {fieldError('role')}
                  </label>
                  <label>
                    <span>{content.enquiry.count}</span>
                    <input name="count" type="number" min="1" inputMode="numeric" value={values.count ?? ''} onChange={(event) => update('count', event.target.value)} aria-invalid={Boolean(errors.count)} aria-describedby={errors.count ? 'count-error' : undefined} />
                    {fieldError('count')}
                  </label>
                  <label>
                    <span>{content.enquiry.startDate}</span>
                    <input name="startDate" type="date" value={values.startDate ?? ''} onChange={(event) => update('startDate', event.target.value)} />
                  </label>
                </>
              ) : (
                <>
                  <label>
                    <span>{content.enquiry.origin}</span>
                    <input name="origin" value={values.origin ?? ''} onChange={(event) => update('origin', event.target.value)} maxLength={120} autoComplete="address-level2" aria-invalid={Boolean(errors.origin)} aria-describedby={errors.origin ? 'origin-error' : undefined} />
                    {fieldError('origin')}
                  </label>
                  <label>
                    <span>{content.enquiry.destination}</span>
                    <input name="destination" value={values.destination ?? ''} onChange={(event) => update('destination', event.target.value)} maxLength={120} autoComplete="off" aria-invalid={Boolean(errors.destination)} aria-describedby={errors.destination ? 'destination-error' : undefined} />
                    {fieldError('destination')}
                  </label>
                  <label>
                    <span>{content.enquiry.travellers}</span>
                    <input name="travellers" type="number" min="1" inputMode="numeric" value={values.travellers ?? ''} onChange={(event) => update('travellers', event.target.value)} aria-invalid={Boolean(errors.travellers)} aria-describedby={errors.travellers ? 'travellers-error' : undefined} />
                    {fieldError('travellers')}
                  </label>
                  <label>
                    <span>{content.enquiry.dates}</span>
                    <input name="dates" value={values.dates ?? ''} onChange={(event) => update('dates', event.target.value)} maxLength={80} placeholder={locale === 'ar' ? 'مثال: 10 إلى 18 ديسمبر' : 'Example: 10 to 18 December'} />
                  </label>
                  <label className="wide-field">
                    <span>{content.enquiry.support}</span>
                    <select name="support" value={values.support ?? ''} onChange={(event) => update('support', event.target.value)}>
                      <option value="">{locale === 'ar' ? 'اختر نوع الدعم' : 'Choose support'}</option>
                      {(locale === 'ar' ? ['استشارة سفر', 'رحلات وفندق', 'نقل من المطار', 'تخطيط رحلة كاملة'] : ['Travel consultation', 'Flights and hotel', 'Airport transfer', 'Complete trip planning']).map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </label>
                </>
              )}
            </div>
            <div className="enquiry-submit">
              <p>{content.common.externalWhatsApp}</p>
              <button className={`button ${service === 'workforce' ? 'button-emerald' : 'button-blue'}`} type="submit">{content.enquiry.continue}<span aria-hidden="true">↗</span></button>
            </div>
            {status && <p className="form-status" role="status">{status} {readyUrl && <a href={readyUrl} target="_blank" rel="noopener noreferrer">{content.enquiry.continue}</a>}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
