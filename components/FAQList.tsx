'use client';

import type { Locale } from '@/config/business';
import type { FAQItem } from '@/content/types';
import { trackSafeEvent } from '@/lib/analytics';
import { sequenceNumber } from '@/lib/locale';

export function FAQList({ items, locale }: { items: FAQItem[]; locale: Locale }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details
          key={item.question}
          name="frequently-asked"
          onToggle={(event) => {
            if (event.currentTarget.open) trackSafeEvent('faq_opened', { locale, pagePath: window.location.pathname });
          }}
        >
          <summary><span>{sequenceNumber(locale, index + 1)}</span>{item.question}<b aria-hidden="true">+</b></summary>
          <div><p>{item.answer}</p></div>
        </details>
      ))}
    </div>
  );
}
