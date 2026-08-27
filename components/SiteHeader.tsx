'use client';

import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import { type MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BUSINESS, type Locale } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { pairedLocalePath } from '@/lib/routes';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { trackSafeEvent } from '@/lib/analytics';
import { sequenceNumber } from '@/lib/locale';

export function SiteHeader({ locale, content }: { locale: Locale; content: SiteContent }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const otherLocale: Locale = locale === 'en' ? 'ar' : 'en';
  const languageHref = useMemo(() => {
    const safe = new URLSearchParams();
    searchParams.forEach((value, key) => {
      if (key === 'service' || key === 'ref' || key.startsWith('utm_')) safe.append(key, value);
    });
    const query = safe.toString();
    return `${pairedLocalePath(pathname, otherLocale)}${query ? `?${query}` : ''}`;
  }, [otherLocale, pathname, searchParams]);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) window.setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const inertTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-inert-when-menu]'));
    if (!open) {
      document.body.style.overflow = '';
      inertTargets.forEach((target) => target.removeAttribute('inert'));
      return;
    }

    document.body.style.overflow = 'hidden';
    inertTargets.forEach((target) => target.setAttribute('inert', ''));
    const first = dialogRef.current?.querySelector<HTMLElement>('[data-first]');
    first?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => !element.hasAttribute('hidden'));
      if (!focusable.length) return;
      const firstElement = focusable[0];
      const lastElement = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1041) close(false);
    };
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      inertTargets.forEach((target) => target.removeAttribute('inert'));
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [close, open]);

  const navItems = [
    { href: `/${locale}`, label: content.nav.home },
    { href: `/${locale}/manpower`, label: content.nav.manpower },
    { href: `/${locale}/travel`, label: content.nav.travel },
    { href: `/${locale}/about`, label: content.nav.about },
    { href: `/${locale}/contact`, label: content.nav.contact },
  ];
  const whatsapp = buildWhatsAppUrl({ service: 'general', locale });
  const rememberLanguage = (event: MouseEvent<HTMLAnchorElement>) => {
    if (window.location.hash) event.currentTarget.href = `${languageHref}${window.location.hash}`;
    window.localStorage.setItem('preferred_locale', otherLocale);
    document.cookie = `preferred_locale=${otherLocale}; path=/; max-age=31536000; samesite=lax`;
    trackSafeEvent('language_switched', { locale, pagePath: pathname });
  };
  const directionArrow = locale === 'ar' ? '↖' : '↗';

  return (
    <>
      <a className="skip-link" href="#main-content">{locale === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
      <header className={`shell-header${scrolled ? ' is-scrolled' : ''}`} data-inert-when-menu>
        <a className="shell-brand" href={`/${locale}`} aria-label={`${BUSINESS.brandName} ${content.nav.home}`}>
          <Image src="/icon-192.png" alt="" width={52} height={52} priority />
          <span>
            <strong>{BUSINESS.brandName}</strong>
            <small>{locale === 'ar' ? 'استشارات إدارية' : 'Management Consultancies'}</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-tools">
          <a
            className="language-link"
            href={languageHref}
            lang={otherLocale}
            hrefLang={otherLocale}
            onClick={rememberLanguage}
          >
            {content.nav.switchLanguage}
          </a>
          <a
            className="header-whatsapp"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackSafeEvent('whatsapp_clicked', { locale, service: 'general', pagePath: pathname })}
          >
            {content.nav.whatsapp}
          </a>
          <button
            ref={triggerRef}
            className="menu-trigger"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={content.nav.menu}
            onClick={() => setOpen(true)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu-layer${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <button className="menu-backdrop" type="button" tabIndex={-1} aria-label={content.nav.close} onClick={() => close()} />
        <div id="mobile-navigation" ref={dialogRef} className="mobile-menu" role="dialog" aria-modal="true" aria-label={content.nav.menu}>
          <div className="mobile-menu-head">
            <span>{BUSINESS.brandName}</span>
            <button data-first type="button" className="menu-close" onClick={() => close()} aria-label={content.nav.close}>×</button>
          </div>
          <nav aria-label={content.nav.menu}>
            {navItems.map((item, index) => (
              <a key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
                <span>{sequenceNumber(locale, index + 1)}</span>{item.label}<b aria-hidden="true">{directionArrow}</b>
              </a>
            ))}
          </nav>
          <div className="mobile-menu-actions">
            <a href={languageHref} lang={otherLocale} hrefLang={otherLocale} onClick={rememberLanguage}>{content.nav.switchLanguage}</a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">{content.whatsapp.general}</a>
          </div>
          <address>
            <a dir="ltr" href={BUSINESS.telephoneLink}>{BUSINESS.displayPhone}</a>
            <a dir="ltr" href={BUSINESS.emailLink}>{BUSINESS.email}</a>
            <span>{BUSINESS.location[locale]}</span>
          </address>
        </div>
      </div>
    </>
  );
}
