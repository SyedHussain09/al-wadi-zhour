import { describe, expect, it } from 'vitest';
import { COMPLIANCE, SOCIAL_LINKS } from '@/config/business';
import { approvedTestimonials, TESTIMONIALS } from '@/data/testimonials';
import { localePath, pairedLocalePath } from '@/lib/routes';
import { buildWhatsAppMessage, buildWhatsAppUrl, normalizeWhatsAppNumber } from '@/lib/whatsapp';
import { sequenceNumber } from '@/lib/locale';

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
    expect(buildWhatsAppMessage({ service: 'travel', locale: 'ar' })).toContain('استفسار بشأن السفر');
  });

  it('removes empty values and encodes exactly once', () => {
    const url = buildWhatsAppUrl({ service: 'travel', locale: 'en', values: { origin: 'Dubai & Sharjah', destination: 'Paris', departureDate: '' } });
    expect(url).not.toContain('undefined');
    expect(decodeURIComponent(url.split('?text=')[1])).toContain('Dubai & Sharjah');
    expect(decodeURIComponent(url.split('?text=')[1])).not.toContain('Departure:');
  });

  it('preserves Arabic and special characters', () => {
    const url = buildWhatsAppUrl({ service: 'workforce', locale: 'ar', values: { emirate: 'أبوظبي', roles: 'صيانة + تشغيل', count: 0 } });
    const message = decodeURIComponent(url.split('?text=')[1]);
    expect(message).toContain('أبوظبي');
    expect(message).toContain('صيانة + تشغيل');
    expect(message).toContain('العدد التقريبي: 0');
  });

  it('includes the complete progressive workforce details', () => {
    const message = buildWhatsAppMessage({
      service: 'workforce',
      locale: 'en',
      values: {
        fullName: 'Sam Noor', company: 'Example LLC', phone: '+971500000000', email: 'sam@example.com',
        emirate: 'Dubai', industry: 'Facilities', roles: 'Technicians', count: 12, startDate: '2026-10-01',
        duration: 'Six months', additionalRequirements: 'Safety induction', preferredContact: 'whatsapp',
      },
    });
    expect(message).toContain('Company: Example LLC');
    expect(message).toContain('Required roles: Technicians');
    expect(message).toContain('Additional requirements: Safety induction');
  });

  it('includes travel and general enquiry details without markup', () => {
    const travel = buildWhatsAppMessage({ service: 'travel', locale: 'en', values: { adults: 2, children: 1, tripType: 'Return', notes: '<script>note</script>' } });
    const general = buildWhatsAppMessage({ service: 'general', locale: 'en', values: { fullName: 'Mira', message: 'Please call me', preferredContact: 'phone' } });
    expect(travel).toContain('Adults: 2');
    expect(travel).toContain('Children: 1');
    expect(travel).not.toContain('<script>');
    expect(general).toContain('Name: Mira');
    expect(general).toContain('Message: Please call me');
  });

  it('preserves longer enquiry notes allowed by the form', () => {
    const notes = 'A'.repeat(300);
    const message = buildWhatsAppMessage({ service: 'travel', locale: 'en', values: { notes } });
    expect(message).toContain(notes);
  });

  it('localizes preferred contact values in Arabic', () => {
    const message = buildWhatsAppMessage({ service: 'general', locale: 'ar', values: { preferredContact: 'phone' } });
    expect(message).toContain('طريقة التواصل المفضلة: اتصال هاتفي');
    expect(message).not.toContain('preferredContact');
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

  it('keeps every regulated service claim behind approval', () => {
    expect(Object.values(COMPLIANCE)).toEqual([false, false, false, false, false, false, false]);
  });

  it('hides every unapproved draft testimonial', () => {
    expect(TESTIMONIALS).toHaveLength(10);
    expect(approvedTestimonials(TESTIMONIALS)).toHaveLength(0);
  });

  it('localizes visible Arabic sequence numbers', () => {
    expect(sequenceNumber('en', 4)).toBe('04');
    expect(sequenceNumber('ar', 4)).toBe('٠٤');
  });
});
