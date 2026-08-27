import Image from 'next/image';
import { ASSETS } from '@/config/assets';
import { BUSINESS, type Locale } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { sequenceNumber } from '@/lib/locale';

export function AboutPage({ locale, content }: { locale: Locale; content: SiteContent }) {
  const data = content.about;
  return (
    <>
      <section className="about-hero section-shell">
        <div className="about-copy"><p className="eyebrow dark">{data.eyebrow}</p><h1 id="page-title" tabIndex={-1}>{data.title}</h1><p>{data.intro}</p></div>
        <div className="about-image"><Image src={ASSETS.consultancyOffice.src} alt={data.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 56vw" /></div>
      </section>
      <section className="about-focus section-shell" data-reveal>
        <div><p className="micro-label">{data.focusTitle}</p><h2>{data.focusBody}</h2></div>
        <div className="principle-grid">{data.principles.map((item, index) => <article key={item.title}><span>{sequenceNumber(locale, index + 1)}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
      </section>
      <section className="company-facts" data-reveal>
        <div className="section-shell">
          <div><p className="eyebrow">{data.factsTitle}</p><h2>{locale === 'ar' ? BUSINESS.legalNameArabic : BUSINESS.legalName}</h2></div>
          <dl>
            <div><dt>{data.legalNameLabel}</dt><dd>{locale === 'ar' ? BUSINESS.legalNameArabic : BUSINESS.legalName}</dd></div>
            <div><dt>{data.activityLabel}</dt><dd>{BUSINESS.registeredActivities[locale].join(' · ')}</dd></div>
            <div><dt>{data.licenceLabel}</dt><dd dir="ltr">{BUSINESS.licence.number}</dd></div>
            <div><dt>{data.registerLabel}</dt><dd dir="ltr">{BUSINESS.licence.commercialRegister}</dd></div>
            <div><dt>{data.chamberLabel}</dt><dd dir="ltr">{BUSINESS.licence.chamberMembership}</dd></div>
            <div><dt>{data.baseLabel}</dt><dd>{BUSINESS.location[locale]}</dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
