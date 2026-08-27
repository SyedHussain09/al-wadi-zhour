import Image from 'next/image';
import { ASSETS } from '@/config/assets';
import { BUSINESS, COMPLIANCE, type Locale } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { EnquiryGateway } from '@/components/EnquiryGateway';
import { FAQList } from '@/components/FAQList';
import { TestimonialCarousel } from '@/components/TestimonialCarousel';
import { FAQStructuredData } from '@/components/StructuredData';
import { TrackedLink } from '@/components/TrackedLink';
import { sequenceNumber } from '@/lib/locale';
import { approvedTestimonials, TESTIMONIALS } from '@/data/testimonials';

export function HomePage({ locale, content }: { locale: Locale; content: SiteContent }) {
  const arrow = locale === 'ar' ? '↖' : '↗';
  const testimonials = COMPLIANCE.testimonialsApproved ? approvedTestimonials(TESTIMONIALS) : [];
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-media">
          <Image
            src={ASSETS.homeHero.src}
            alt={locale === 'ar' ? 'مساحة استشارية تجمع استفسارات القوى العاملة والسفر' : 'A consultation space connecting workforce and travel enquiries'}
            fill
            priority
            sizes="(max-width: 820px) 100vw, 58vw"
          />
          <div className="image-sheen" />
          <span className="media-caption"><b>{sequenceNumber(locale, 1)}</b>{content.common.allEmirates}</span>
        </div>
        <div className="home-hero-copy">
          <p className="eyebrow">{content.home.eyebrow}</p>
          <h1 id="home-title">{content.home.title}</h1>
          <p className="lead">{content.home.intro}</p>
          <div className="hero-cta-row">
            <TrackedLink className="button button-emerald" href={`/${locale}/manpower`} event="manpower_cta_clicked" locale={locale} service="workforce">{content.home.workforceAction}<span aria-hidden="true">{arrow}</span></TrackedLink>
            <TrackedLink className="button button-blue" href={`/${locale}/travel`} event="travel_cta_clicked" locale={locale} service="travel">{content.home.travelAction}<span aria-hidden="true">{arrow}</span></TrackedLink>
          </div>
          <TrackedLink className="text-link" href={buildWhatsAppUrl({ service: 'general', locale })} event="whatsapp_clicked" locale={locale} service="general" external newTab>
            {content.nav.whatsapp}<span aria-hidden="true">{arrow}</span>
          </TrackedLink>
        </div>
        <div className="gateway-line" aria-hidden="true"><i /><i /><i /></div>
      </section>

      <section className="pathway-section section-shell" aria-label={content.home.pathwaysTitle} data-reveal>
        <div className="pathway-heading">
          <p className="eyebrow dark">{content.home.pathwaysEyebrow}</p>
          <h2>{content.home.pathwaysTitle}</h2>
        </div>
        <div className="pathway-grid">
          {content.home.paths.map((path, index) => (
            <a className={`large-path-card ${index === 0 ? 'emerald-path' : 'blue-path'}`} href={`/${locale}/${index === 0 ? 'manpower' : 'travel'}`} key={path.title}>
              <div><span>{sequenceNumber(locale, index + 1)}</span><small>{path.eyebrow}</small></div>
              <h3>{path.title}</h3>
              <p>{path.body}</p>
              <b>{path.action}<span aria-hidden="true">{arrow}</span></b>
            </a>
          ))}
        </div>
      </section>

      <aside className="trust-ribbon section-shell" aria-label={content.home.trustTitle} data-reveal>
        <div><span className="trust-mark" aria-hidden="true">W</span><strong>{content.home.trustTitle}</strong></div>
        <ul>{content.home.trustFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
      </aside>

      <section className="journeys-section section-shell" aria-labelledby="journeys-title" data-reveal>
        <div className="section-intro">
          <p className="eyebrow dark">{content.home.journeysEyebrow}</p>
          <h2 id="journeys-title">{content.home.journeysTitle}</h2>
        </div>
        <article className="journey-panel workforce-journey">
          <div className="journey-image">
            <Image src={ASSETS.workforceRequirement.src} alt={content.home.workforceImageAlt} fill sizes="(max-width: 760px) 100vw, 50vw" />
            <span aria-hidden="true">{sequenceNumber(locale, 1)}</span>
          </div>
          <div className="journey-copy">
            <p className="micro-label">{content.nav.manpower}</p>
            <h3>{content.home.workforceTitle}</h3>
            <p>{content.home.workforceBody}</p>
            <ol>{content.workforce.steps.map((step, index) => <li key={step.title}><span>{sequenceNumber(locale, index + 1)}</span>{step.title}</li>)}</ol>
            <a className="text-link" href={`/${locale}/manpower`}>{content.common.viewDetails}<span aria-hidden="true">{arrow}</span></a>
          </div>
        </article>
        <article className="journey-panel travel-journey">
          <div className="journey-image">
            <Image src={ASSETS.travelConsultation.src} alt={content.home.travelImageAlt} fill sizes="(max-width: 760px) 100vw, 50vw" />
            <span aria-hidden="true">{sequenceNumber(locale, 2)}</span>
          </div>
          <div className="journey-copy">
            <p className="micro-label">{content.nav.travel}</p>
            <h3>{content.home.travelTitle}</h3>
            <p>{content.home.travelBody}</p>
            <ol>{content.travel.steps.map((step, index) => <li key={step.title}><span>{sequenceNumber(locale, index + 1)}</span>{step.title}</li>)}</ol>
            <a className="text-link" href={`/${locale}/travel`}>{content.common.viewDetails}<span aria-hidden="true">{arrow}</span></a>
          </div>
        </article>
      </section>

      <section className="coverage-section" data-reveal>
        <div className="section-shell coverage-layout">
          <div className="coverage-copy">
            <p className="eyebrow">{content.home.coverageEyebrow}</p>
            <h2>{content.home.coverageTitle}</h2>
            <p>{content.home.coverageBody}</p>
          </div>
          <div className="emirate-orbit" aria-label={content.common.allEmirates}>
            {BUSINESS.coverage[locale].map((emirate, index) => <span key={emirate}><b>{sequenceNumber(locale, index + 1)}</b>{emirate}</span>)}
          </div>
          <div className="why-grid">
            <h3>{content.home.whyTitle}</h3>
            {content.home.why.map((item, index) => <article key={item.title}><span>{sequenceNumber(locale, index + 1)}</span><strong>{item.title}</strong><p>{item.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="enquiry-section section-shell" id="enquiry" data-reveal>
        <div className="section-intro split-intro">
          <div><p className="eyebrow dark">{content.home.enquiryEyebrow}</p><h2>{content.home.enquiryTitle}</h2></div>
          <p>{content.home.enquiryBody}</p>
        </div>
        <EnquiryGateway locale={locale} content={content} />
      </section>

      {testimonials.length > 0 && <TestimonialCarousel items={testimonials} locale={locale} />}

      <section className="faq-section section-shell" data-reveal>
        <div className="section-intro compact"><p className="eyebrow dark">{locale === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}</p><h2>{content.home.faqTitle}</h2></div>
        <FAQList items={content.home.faqs} locale={locale} />
      </section>

      <section className="closing-gateway section-shell" data-reveal>
        <Image src={ASSETS.contactGateway.src} alt="" fill sizes="100vw" />
        <div className="closing-overlay" />
        <div>
          <p className="eyebrow">{BUSINESS.brandName}</p>
          <h2>{content.home.finalTitle}</h2>
          <p>{content.home.finalBody}</p>
          <div className="hero-cta-row">
            <TrackedLink className="button button-emerald" href={`/${locale}/contact?service=workforce`} event="manpower_cta_clicked" locale={locale} service="workforce">{content.home.workforceAction}<span aria-hidden="true">{arrow}</span></TrackedLink>
            <TrackedLink className="button button-blue" href={`/${locale}/contact?service=travel`} event="travel_cta_clicked" locale={locale} service="travel">{content.home.travelAction}<span aria-hidden="true">{arrow}</span></TrackedLink>
          </div>
        </div>
      </section>
      <FAQStructuredData items={content.home.faqs} />
    </>
  );
}
