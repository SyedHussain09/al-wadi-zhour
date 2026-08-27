import Image from 'next/image';
import Link from 'next/link';
import { ASSETS } from '@/config/assets';
import { BUSINESS, type Locale } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { EnquiryGateway } from '@/components/EnquiryGateway';

export function HomePage({ locale, content }: { locale: Locale; content: SiteContent }) {
  const arrow = locale === 'ar' ? '↖' : '↗';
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
          <span className="media-caption"><b>01</b>{content.common.allEmirates}</span>
        </div>
        <div className="home-hero-copy">
          <p className="eyebrow">{content.home.eyebrow}</p>
          <h1 id="home-title">{content.home.title}</h1>
          <p className="lead">{content.home.intro}</p>
          <div className="hero-cta-row">
            <Link className="button button-emerald" href={`/${locale}/manpower`}>{content.home.workforceAction}<span aria-hidden="true">{arrow}</span></Link>
            <Link className="button button-blue" href={`/${locale}/travel`}>{content.home.travelAction}<span aria-hidden="true">{arrow}</span></Link>
          </div>
          <a className="text-link" href={buildWhatsAppUrl({ service: 'general', locale })} target="_blank" rel="noopener noreferrer">
            {content.nav.whatsapp}<span aria-hidden="true">{arrow}</span>
          </a>
        </div>
        <div className="gateway-line" aria-hidden="true"><i /><i /><i /></div>
      </section>

      <section className="pathway-section section-shell" aria-label={content.home.journeysTitle} data-reveal>
        <div className="pathway-heading">
          <p className="eyebrow dark">{content.home.journeysEyebrow}</p>
          <h2>{content.home.journeysTitle}</h2>
        </div>
        <div className="pathway-grid">
          {content.home.paths.map((path, index) => (
            <Link className={`large-path-card ${index === 0 ? 'emerald-path' : 'blue-path'}`} href={`/${locale}/${index === 0 ? 'manpower' : 'travel'}`} key={path.title}>
              <div><span>0{index + 1}</span><small>{path.eyebrow}</small></div>
              <h3>{path.title}</h3>
              <p>{path.body}</p>
              <b>{path.action}<span aria-hidden="true">{arrow}</span></b>
            </Link>
          ))}
        </div>
      </section>

      <aside className="trust-ribbon section-shell" aria-label={content.home.trustTitle} data-reveal>
        <div><span className="trust-mark" aria-hidden="true">W</span><strong>{content.home.trustTitle}</strong></div>
        <ul>{content.home.trustFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
      </aside>

      <section className="coverage-section" data-reveal>
        <div className="section-shell coverage-layout">
          <div className="coverage-copy">
            <p className="eyebrow">{content.home.coverageEyebrow}</p>
            <h2>{content.home.coverageTitle}</h2>
            <p>{content.home.coverageBody}</p>
          </div>
          <div className="emirate-orbit" aria-label={content.common.allEmirates}>
            {BUSINESS.coverage[locale].map((emirate, index) => <span key={emirate}><b>{String(index + 1).padStart(2, '0')}</b>{emirate}</span>)}
          </div>
          <div className="why-grid">
            <h3>{content.home.whyTitle}</h3>
            {content.home.why.map((item, index) => <article key={item.title}><span>0{index + 1}</span><strong>{item.title}</strong><p>{item.body}</p></article>)}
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

      <section className="closing-gateway section-shell" data-reveal>
        <Image src={ASSETS.contactGateway.src} alt="" fill sizes="100vw" />
        <div className="closing-overlay" />
        <div>
          <p className="eyebrow">{BUSINESS.brandName}</p>
          <h2>{content.home.finalTitle}</h2>
          <p>{content.home.finalBody}</p>
          <div className="hero-cta-row">
            <Link className="button button-emerald" href={`/${locale}/contact?service=workforce`}>{content.home.workforceAction}<span aria-hidden="true">{arrow}</span></Link>
            <Link className="button button-blue" href={`/${locale}/contact?service=travel`}>{content.home.travelAction}<span aria-hidden="true">{arrow}</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
