import Image from 'next/image';
import { Suspense } from 'react';
import { BUSINESS, COMPLIANCE, SOCIAL_LINKS, type Locale } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { FooterLanguageSwitch } from '@/components/FooterLanguageSwitch';
import { TrackedLink } from '@/components/TrackedLink';

export function SiteFooter({ locale, content }: { locale: Locale; content: SiteContent }) {
  const verifiedSocials = COMPLIANCE.socialProfilesVerified
    ? Object.entries(SOCIAL_LINKS).filter(([, account]) => account.verified)
    : [];
  return (
    <footer className="site-footer" data-inert-when-menu>
      <div className="footer-main">
        <div className="footer-brand">
          <Image src="/icon-192.png" alt="" width={64} height={64} />
          <div><strong>{BUSINESS.brandName}</strong><p>{content.footer.summary}</p></div>
        </div>
        <div className="footer-links">
          <div>
            <h2>{content.footer.explore}</h2>
            <a href={`/${locale}/manpower`}>{content.nav.manpower}</a>
            <a href={`/${locale}/travel`}>{content.nav.travel}</a>
            <a href={`/${locale}/about`}>{content.nav.about}</a>
          </div>
          <div>
            <h2>{content.footer.contact}</h2>
            <TrackedLink dir="ltr" href={BUSINESS.telephoneLink} event="phone_clicked" locale={locale} external>{BUSINESS.displayPhone}</TrackedLink>
            <TrackedLink dir="ltr" href={BUSINESS.emailLink} event="email_clicked" locale={locale} external>{BUSINESS.email}</TrackedLink>
            <TrackedLink href={buildWhatsAppUrl({ service: 'general', locale })} event="whatsapp_clicked" locale={locale} service="general" external newTab>{content.nav.whatsapp}</TrackedLink>
          </div>
          <div>
            <h2>{content.footer.legal}</h2>
            <a href={`/${locale}/privacy`}>{content.footer.privacy}</a>
            <a href={`/${locale}/terms`}>{content.footer.terms}</a>
            <a href={`/${locale}/contact`}>{content.nav.contact}</a>
            <Suspense fallback={<a href={`/${locale === 'en' ? 'ar' : 'en'}`}>{content.nav.switchLanguage}</a>}>
              <FooterLanguageSwitch locale={locale} label={content.nav.switchLanguage} />
            </Suspense>
          </div>
        </div>
      </div>
      {verifiedSocials.length > 0 && (
        <div className="verified-socials">
          {verifiedSocials.map(([name, account]) => <a key={name} href={account.url} rel="noopener noreferrer" target="_blank">{name}</a>)}
        </div>
      )}
      <div className="footer-base">
        <span>© {new Date().getFullYear()} {BUSINESS.brandName}. {content.footer.rights}</span>
        <span>{BUSINESS.location[locale]} · {content.about.licenceLabel} {BUSINESS.licence.number}</span>
      </div>
    </footer>
  );
}
