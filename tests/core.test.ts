import { describe, expect, it } from 'vitest';
import { COMPLIANCE, SOCIAL_LINKS } from '@/config/business';
import { approvedTestimonials, TESTIMONIALS } from '@/data/testimonials';
import { localePath, pairedLocalePath } from '@/lib/routes';
import { buildWhatsAppMessage, buildWhatsAppUrl, normalizeWhatsAppNumber } from '@/lib/whatsapp';

describe('WhatsApp builder', () => {
  it('normalizes the public number', () => {
    expect(normalizeWhatsAppNumber('+971 56 858 8006')).toBe('971568588006');
    expect(normalizeWhatsAppNumber('(971) 56 858 8006')).toBe('971568588006');
  });

  it('builds distinct English service messages', () => {
    expect(buildWhatsAppMessage({ service: 'general', locale: 'en' })).toContain('know more');
    expect(buildWhatsAppMessage({ service: 'workforce', locale: 'en' })).toContain('workforce support');
    expect(buildWhatsAppMessage({ service: 'travel', locale: 'en' })).toContain('planning a trip');
  });

  it('builds distinct Arabic service messages', () => {
    expect(buildWhatsAppMessage({ service: 'general', locale: 'ar' })).toContain('خدماتكم');
    expect(buildWhatsAppMessage({ service: 'workforce', locale: 'ar' })).toContain('للقوى العاملة');
    expect(buildWhatsAppMessage({ service: 'travel', locale: 'ar' })).toContain('تخطيط رحلة');
  });

  it('removes empty values and encodes exactly once', () => {
    const url = buildWhatsAppUrl({ service: 'travel', locale: 'en', values: { origin: 'Dubai & Sharjah', destination: 'Paris', dates: '' } });
    expect(url).not.toContain('undefined');
    expect(decodeURIComponent(url.split('?text=')[1])).toContain('Dubai & Sharjah');
    expect(decodeURIComponent(url.split('?text=')[1])).not.toContain('Dates:');
  });

  it('preserves Arabic and special characters', () => {
    const url = buildWhatsAppUrl({ service: 'workforce', locale: 'ar', values: { emirate: 'أبوظبي', role: 'صيانة + تشغيل', count: 0 } });
    const message = decodeURIComponent(url.split('?text=')[1]);
    expect(message).toContain('أبوظبي');
    expect(message).toContain('صيانة + تشغيل');
    expect(message).toContain('العدد التقريبي: 0');
  });
});

describe('localized routes and approval gates', () => {
  it('creates paired locale routes', () => {
    expect(localePath('en', 'travel')).toBe('/en/travel');
    expect(pairedLocalePath('/en/manpower', 'ar')).toBe('/ar/manpower');
  });

  it('keeps unverified social profiles disabled', () => {
    expect(SOCIAL_LINKS.instagram.verified).toBe(false);
    expect(SOCIAL_LINKS.facebook.verified).toBe(false);
    expect(COMPLIANCE.socialProfilesVerified).toBe(false);
  });

  it('hides every unapproved draft testimonial', () => {
    expect(TESTIMONIALS).toHaveLength(10);
    expect(approvedTestimonials(TESTIMONIALS)).toHaveLength(0);
  });
});
