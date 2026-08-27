export interface Testimonial {
  id: string;
  quoteEnglish: string;
  quoteArabic: string;
  displayName: string;
  positionOrRelationship: string;
  company: string;
  emirate: string;
  serviceType: 'workforce' | 'travel';
  clientConsentConfirmed: boolean;
  approvedForPublication: boolean;
  translationApproved: boolean;
  optionalPortrait?: string;
  optionalCompanyLogo?: string;
}

export const TESTIMONIALS: Testimonial[] = Array.from({ length: 10 }, (_, index) => ({
  id: `draft-${String(index + 1).padStart(2, '0')}`,
  quoteEnglish: 'Draft testimonial. Replace with approved client feedback.',
  quoteArabic: 'شهادة تجريبية. تستبدل بملاحظات عميل معتمدة.',
  displayName: '',
  positionOrRelationship: '',
  company: '',
  emirate: '',
  serviceType: index % 2 === 0 ? 'workforce' : 'travel',
  clientConsentConfirmed: false,
  approvedForPublication: false,
  translationApproved: false,
}));

export function approvedTestimonials(testimonials: Testimonial[]): Testimonial[] {
  return testimonials.filter((item) => item.clientConsentConfirmed && item.approvedForPublication && item.translationApproved);
}
