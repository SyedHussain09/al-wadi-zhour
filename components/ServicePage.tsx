import Image from 'next/image';
import { ASSETS } from '@/config/assets';
import { COMPLIANCE, type Locale } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { EnquiryGateway } from '@/components/EnquiryGateway';
import { FAQList } from '@/components/FAQList';
import { FAQStructuredData } from '@/components/StructuredData';
import { sequenceNumber } from '@/lib/locale';

export function ServicePage({ locale, content, service }: { locale: Locale; content: SiteContent; service: 'workforce' | 'travel' }) {
  const data = service === 'workforce' ? content.workforce : content.travel;
  const heroAsset = service === 'workforce' ? ASSETS.workforceReadiness : ASSETS.travelAirport;
  const detailAsset = service === 'workforce' ? ASSETS.workforceOperations : ASSETS.travelPlanning;
  const arrow = locale === 'ar' ? '↖' : '↗';
  const travelScopePending = service === 'travel' && !COMPLIANCE.travelBookingClaimsApproved;
  const detailsTitle = travelScopePending
    ? locale === 'ar' ? 'أنواع استفسارات السفر' : 'Types of travel enquiry'
    : data.detailsTitle;
  const details = travelScopePending
    ? locale === 'ar'
      ? ['مراجعة تفاصيل الرحلة', 'مناقشة المسار والتاريخ', 'مناقشة معلومات الإقامة', 'مناقشة النقل من المطار', 'استفسار رحلة عائلية', 'استفسار رحلة عمل']
      : ['Journey detail review', 'Route and date discussion', 'Stay information discussion', 'Airport transport discussion', 'Family journey enquiry', 'Business journey enquiry']
    : data.details;
  return (
    <>
      <nav className="breadcrumbs section-shell" aria-label={locale === 'ar' ? 'مسار الصفحة' : 'Breadcrumb'}>
        <a href={`/${locale}`}>{content.nav.home}</a><span aria-hidden="true">/</span><span aria-current="page">{service === 'workforce' ? content.nav.manpower : content.nav.travel}</span>
      </nav>
      <section className={`interior-hero ${service}-theme`}>
        <div className="interior-hero-copy">
          <p className="eyebrow">{data.eyebrow}</p>
          <h1 id="page-title" tabIndex={-1}>{data.title}</h1>
          <p>{data.intro}</p>
          <a className={`button ${service === 'workforce' ? 'button-emerald' : 'button-blue'}`} href="#enquiry">{data.enquiryTitle}<span aria-hidden="true">↓</span></a>
        </div>
        <div className="interior-hero-media">
          <Image src={heroAsset.src} alt={data.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 52vw" />
          <span>{sequenceNumber(locale, service === 'workforce' ? 1 : 2)} · {content.common.allEmirates}</span>
        </div>
      </section>

      <section className="service-overview section-shell" data-reveal>
        <div className="service-overview-copy"><p className="micro-label">{data.overviewTitle}</p><h2>{data.overview}</h2></div>
        <div className="detail-chips"><h3>{detailsTitle}</h3>{details.map((detail, index) => <span key={detail}><b>{sequenceNumber(locale, index + 1)}</b>{detail}</span>)}</div>
      </section>

      <section className={`process-section ${service}-process`} data-reveal>
        <div className="section-shell">
          <div className="section-intro compact"><p className="eyebrow">{service === 'workforce' ? content.nav.manpower : content.nav.travel}</p><h2>{data.stepsTitle}</h2></div>
          <div className="process-grid">{data.steps.map((step, index) => <article key={step.title}><span>{sequenceNumber(locale, index + 1)}</span><h3>{step.title}</h3><p>{step.body}</p></article>)}</div>
          <div className="service-gallery">
            <div><Image src={detailAsset.src} alt={data.detailImageAlt} fill sizes="(max-width: 760px) 100vw, 80vw" /></div>
          </div>
        </div>
      </section>

      <aside className="scope-note section-shell" data-reveal>
        <span className="scope-icon" aria-hidden="true">i</span><div><h2>{data.noteTitle}</h2><p>{data.note}</p></div>
      </aside>

      <section className="service-enquiry section-shell" id="enquiry" data-reveal>
        <div className="section-intro split-intro"><div><p className="eyebrow dark">{data.eyebrow}</p><h2>{data.enquiryTitle}</h2></div><p>{data.enquiryIntro}</p></div>
        <EnquiryGateway locale={locale} content={content} defaultService={service} />
      </section>

      <section className="faq-section section-shell" data-reveal>
        <div className="section-intro compact"><p className="eyebrow dark">{locale === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}</p><h2>{locale === 'ar' ? 'أسئلة قبل أن تبدأ' : 'Questions before you begin'}</h2></div>
        <FAQList items={data.faqs} locale={locale} />
        <a className="text-link faq-contact" href={`/${locale}/contact?service=${service}`}>{content.common.contactUs}<span aria-hidden="true">{arrow}</span></a>
      </section>
      <FAQStructuredData items={data.faqs} />
    </>
  );
}
