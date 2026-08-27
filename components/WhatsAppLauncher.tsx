'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale, ServiceKind } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { trackSafeEvent } from '@/lib/analytics';

export function WhatsAppLauncher({ locale, content }: { locale: Locale; content: SiteContent }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        window.setTimeout(() => triggerRef.current?.focus(), 0);
      }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  const choices: Array<{ service: ServiceKind; label: string }> = [
    { service: 'workforce', label: content.whatsapp.workforce },
    { service: 'travel', label: content.whatsapp.travel },
    { service: 'general', label: content.whatsapp.general },
  ];

  return (
    <div className={`whatsapp-launcher${open ? ' is-open' : ''}`} data-inert-when-menu>
      {open && <button className="whatsapp-dismiss" type="button" aria-label={content.nav.close} onClick={() => setOpen(false)} />}
      <div className="whatsapp-panel" role="dialog" aria-modal="false" aria-label={content.whatsapp.choose} aria-hidden={!open}>
        <div><span className="micro-label">AL WADI ZHOUR</span><strong>{content.whatsapp.choose}</strong></div>
        {choices.map((choice, index) => (
          <a
            ref={index === 0 ? firstLinkRef : undefined}
            key={choice.service}
            href={buildWhatsAppUrl({ service: choice.service, locale })}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              trackSafeEvent('whatsapp_clicked', { locale, service: choice.service, pagePath: window.location.pathname });
              setOpen(false);
            }}
          >
            <span>{index + 1}</span>{choice.label}<b aria-hidden="true">↗</b>
          </a>
        ))}
      </div>
      <button ref={triggerRef} className="whatsapp-trigger" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <span className="whatsapp-glyph" aria-hidden="true">◔</span><span>{content.whatsapp.launcher}</span>
      </button>
    </div>
  );
}
