import type { FAQItem } from '@/content/types';

export function FAQList({ items }: { items: FAQItem[] }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details key={item.question} name="frequently-asked">
          <summary><span>{String(index + 1).padStart(2, '0')}</span>{item.question}<b aria-hidden="true">+</b></summary>
          <div><p>{item.answer}</p></div>
        </details>
      ))}
    </div>
  );
}
