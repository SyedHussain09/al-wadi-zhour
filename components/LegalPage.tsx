import type { Locale } from '@/config/business';
import type { SiteContent } from '@/content/types';
import { sequenceNumber } from '@/lib/locale';

export function LegalPage({ locale, content, page }: { locale: Locale; content: SiteContent; page: 'privacy' | 'terms' }) {
  const data = content[page];
  return (
    <section className="legal-page section-shell">
      <header><p className="eyebrow dark">{data.eyebrow}</p><h1 id="page-title" tabIndex={-1}>{data.title}</h1><p>{data.intro}</p><span>{locale === 'ar' ? 'آخر تحديث ٢٧ أغسطس ٢٠٢٦' : 'Updated 27 August 2026'}</span></header>
      <div className="legal-sections">{data.sections.map((section, index) => <article key={section.title} data-reveal><span>{sequenceNumber(locale, index + 1)}</span><div><h2>{section.title}</h2><p>{section.body}</p></div></article>)}</div>
    </section>
  );
}
