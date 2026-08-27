'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '@/config/business';
import type { Testimonial } from '@/data/testimonials';
import { trackSafeEvent } from '@/lib/analytics';

export function TestimonialCarousel({ items, locale }: { items: Testimonial[]; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const railRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScroll: number } | null>(null);
  const resumeRef = useRef<ReturnType<typeof window.setTimeout> | null>(null);
  const rtl = locale === 'ar';

  const show = useCallback((nextIndex: number, manual = false) => {
    const safeIndex = (nextIndex + items.length) % items.length;
    setIndex(safeIndex);
    const card = railRef.current?.children.item(safeIndex) as HTMLElement | null;
    card?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest', inline: 'start' });
    if (manual) {
      setAnnouncement(locale === 'ar' ? `الشهادة ${safeIndex + 1} من ${items.length}` : `Testimonial ${safeIndex + 1} of ${items.length}`);
      trackSafeEvent('testimonial_manually_changed', { locale, pagePath: window.location.pathname });
      setPaused(true);
      if (resumeRef.current) window.clearTimeout(resumeRef.current);
      resumeRef.current = window.setTimeout(() => setPaused(false), 9000);
    }
  }, [items.length, locale, reducedMotion]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(media.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
      if (resumeRef.current) window.clearTimeout(resumeRef.current);
    };
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || !pageVisible || items.length < 2) return;
    const timer = window.setInterval(() => show(index + 1), 6000);
    return () => window.clearInterval(timer);
  }, [index, items.length, pageVisible, paused, reducedMotion, show]);

  if (items.length === 0) return null;

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    const rail = railRef.current;
    if (!rail) return;
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startScroll: rail.scrollLeft };
    rail.setPointerCapture(event.pointerId);
    setPaused(true);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const rail = railRef.current;
    const drag = dragRef.current;
    if (!rail || !drag || drag.pointerId !== event.pointerId) return;
    rail.scrollLeft = drag.startScroll - (event.clientX - drag.startX);
  }

  function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const distance = event.clientX - drag.startX;
    dragRef.current = null;
    if (Math.abs(distance) > 42) show(index + (distance < 0 ? 1 : -1), true);
    else show(index, true);
  }

  return (
    <section
      className="testimonial-section section-shell"
      aria-roledescription={locale === 'ar' ? 'عارض شهادات' : 'testimonial carousel'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') show(index + (rtl ? -1 : 1), true);
        if (event.key === 'ArrowLeft') show(index + (rtl ? 1 : -1), true);
      }}
      data-reveal
    >
      <div className="testimonial-head">
        <div>
          <p className="eyebrow dark">{locale === 'ar' ? 'آراء معتمدة' : 'Approved feedback'}</p>
          <h2>{locale === 'ar' ? 'تجارب يوافق أصحابها على مشاركتها.' : 'Experiences approved by the people behind them.'}</h2>
        </div>
        <div className="testimonial-controls">
          <button type="button" onClick={() => show(index - 1, true)} aria-label={locale === 'ar' ? 'الشهادة السابقة' : 'Previous testimonial'}>{rtl ? '→' : '←'}</button>
          <button type="button" onClick={() => show(index + 1, true)} aria-label={locale === 'ar' ? 'الشهادة التالية' : 'Next testimonial'}>{rtl ? '←' : '→'}</button>
        </div>
      </div>
      <div
        ref={railRef}
        className="testimonial-rail"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { dragRef.current = null; }}
      >
        {items.map((item, itemIndex) => (
          <article className="testimonial-card" key={item.id} aria-hidden={Math.abs(itemIndex - index) > 2}>
            <span>{String(itemIndex + 1).padStart(2, '0')}</span>
            <blockquote>{locale === 'ar' ? item.quoteArabic : item.quoteEnglish}</blockquote>
            <footer>
              <strong>{item.displayName}</strong>
              <small>{[item.positionOrRelationship, item.company, item.emirate].filter(Boolean).join(' · ')}</small>
            </footer>
          </article>
        ))}
      </div>
      <div className="testimonial-progress" aria-label={locale === 'ar' ? 'اختيار الشهادة' : 'Choose testimonial'}>
        {items.map((item, itemIndex) => (
          <button key={item.id} type="button" aria-current={itemIndex === index ? 'true' : undefined} aria-label={locale === 'ar' ? `عرض الشهادة ${itemIndex + 1}` : `Show testimonial ${itemIndex + 1}`} onClick={() => show(itemIndex, true)} />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{announcement}</p>
    </section>
  );
}
