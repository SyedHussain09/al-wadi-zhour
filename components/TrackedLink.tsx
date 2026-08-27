'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import type { Locale, ServiceKind } from '@/config/business';
import { trackSafeEvent, type SafeEventName } from '@/lib/analytics';

interface TrackedLinkProps {
  href: string;
  event: SafeEventName;
  locale: Locale;
  service?: ServiceKind;
  className?: string;
  dir?: 'ltr' | 'rtl';
  external?: boolean;
  newTab?: boolean;
  children: ReactNode;
}

export function TrackedLink({ href, event, locale, service, className, dir, external = false, newTab = false, children }: TrackedLinkProps) {
  const pathname = usePathname();
  const common = {
    className,
    dir,
    onClick: () => trackSafeEvent(event, { locale, service, pagePath: pathname }),
  };
  const opensOutside = external || /^https?:|^mailto:|^tel:/.test(href);
  return <a {...common} href={href} target={newTab ? '_blank' : undefined} rel={opensOutside && newTab ? 'noopener noreferrer' : undefined}>{children}</a>;
}
