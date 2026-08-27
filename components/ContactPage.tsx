import { BUSINESS, type Locale } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { EnquiryGateway } from '@/components/EnquiryGateway';

export function ContactPage({ locale, content }: { locale: Locale; content: SiteContent }) {
  return (
    <>
      <section className="contact-hero section-shell">
        <div><p className="eyebrow dark">{content.contact.eyebrow}</p><h1 id="page-title" tabIndex={-1}>{content.contact.title}</h1><p>{content.contact.intro}</p></div>
        <div className="contact-direct">
          <span className="micro-label">{content.contact.detailsTitle}</span>
          <a dir="ltr" href={BUSINESS.telephoneLink}>{BUSINESS.displayPhone}<b aria-hidden="true">↗</b></a>
          <a dir="ltr" href={BUSINESS.emailLink}>{BUSINESS.email}<b aria-hidden="true">↗</b></a>
          <p>{content.contact.locationNote}</p>
        </div>
      </section>
      <section className="contact-builder section-shell" data-reveal><EnquiryGateway locale={locale} content={content} /></section>
      <section className="contact-note section-shell" data-reveal><span>i</span><div><h2>{content.contact.hoursTitle}</h2><p>{content.contact.hours}</p></div></section>
    </>
  );
}
