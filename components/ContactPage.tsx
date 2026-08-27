import { BUSINESS, type Locale } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { EnquiryGateway } from '@/components/EnquiryGateway';
import { TrackedLink } from '@/components/TrackedLink';

export function ContactPage({ locale, content }: { locale: Locale; content: SiteContent }) {
  return (
    <>
      <section className="contact-hero section-shell">
        <div><p className="eyebrow dark">{content.contact.eyebrow}</p><h1 id="page-title" tabIndex={-1}>{content.contact.title}</h1><p>{content.contact.intro}</p></div>
        <div className="contact-direct">
          <span className="micro-label">{content.contact.detailsTitle}</span>
          <TrackedLink dir="ltr" href={BUSINESS.telephoneLink} event="phone_clicked" locale={locale} external>{BUSINESS.displayPhone}<b aria-hidden="true">↗</b></TrackedLink>
          <TrackedLink dir="ltr" href={BUSINESS.emailLink} event="email_clicked" locale={locale} external>{BUSINESS.email}<b aria-hidden="true">↗</b></TrackedLink>
          <p>{content.contact.locationNote}</p>
        </div>
      </section>
      <section className="contact-builder section-shell" data-reveal><EnquiryGateway locale={locale} content={content} /></section>
    </>
  );
}
