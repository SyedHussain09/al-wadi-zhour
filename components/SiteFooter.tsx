import Image from 'next/image';
import Link from 'next/link';
import { BUSINESS, SOCIAL_LINKS, type Locale } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export function SiteFooter({ locale, content }: { locale: Locale; content: SiteContent }) {
  const verifiedSocials = Object.entries(SOCIAL_LINKS).filter(([, account]) => account.verified);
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
            <Link href={`/${locale}/manpower`}>{content.nav.manpower}</Link>
            <Link href={`/${locale}/travel`}>{content.nav.travel}</Link>
            <Link href={`/${locale}/about`}>{content.nav.about}</Link>
          </div>
          <div>
            <h2>{content.footer.contact}</h2>
            <a dir="ltr" href={BUSINESS.telephoneLink}>{BUSINESS.displayPhone}</a>
            <a dir="ltr" href={BUSINESS.emailLink}>{BUSINESS.email}</a>
            <a href={buildWhatsAppUrl({ service: 'general', locale })} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
          <div>
            <h2>{content.footer.legal}</h2>
            <Link href={`/${locale}/privacy`}>{content.footer.privacy}</Link>
            <Link href={`/${locale}/terms`}>{content.footer.terms}</Link>
            <Link href={`/${locale}/contact`}>{content.nav.contact}</Link>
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
