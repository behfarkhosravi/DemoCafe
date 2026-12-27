import React from 'react';
import { HelpCircle, Lightbulb, X } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { IDEA_NOTES } from '../data/cafeData';
import { OwnerHintId } from '../types/cafe';

interface OwnerHintButtonProps {
  hintId: OwnerHintId;
  className?: string;
}

export const OwnerHintButton: React.FC<OwnerHintButtonProps> = ({ hintId, className = '' }) => {
  const { hintsEnabled, openHint, lang } = useCafe();
  if (!hintsEnabled) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        openHint(hintId);
      }}
      title={lang === 'fa' ? 'توضیح ایده و گزینه‌ها' : 'Concept & Options'}
      aria-label={lang === 'fa' ? 'نمایش توضیحات و گزینه‌های این بخش' : 'Show feature guide'}
      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--surface)]/90 text-[var(--ink-muted)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${className}`}
    >
      <HelpCircle className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
};

export const OwnerHintModal: React.FC = () => {
  const { activeHintId, closeHint, lang } = useCafe();
  if (!activeHintId) return null;

  const content = IDEA_NOTES[activeHintId];
  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      onClick={closeHint}
    >
      <div
        className="animate-view-enter max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Lightbulb className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-medium text-[var(--accent)]">
                {lang === 'fa' ? 'یادداشت نسخه آزمایشی و گزینه‌ها' : 'Concept Notes & Options'}
              </p>
              <h2 id="guide-modal-title" className="font-serif mt-0.5 text-xl font-bold text-[var(--ink)]">
                {content.title[lang]}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={closeHint}
            aria-label={lang === 'fa' ? 'بستن' : 'Close'}
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[var(--ink)]">
          {content.summary[lang]}
        </p>

        <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
          <p className="text-xs font-bold text-[var(--ink)]">
            {lang === 'fa' ? 'گزینه‌ها و مسیرهای قابل انتخاب:' : 'Available Options & Directions:'}
          </p>
          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--ink-muted)]">
            {content.options[lang].map((opt, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span>{opt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] p-3.5 text-xs leading-relaxed text-[var(--ink)]">
          {content.recommendation[lang]}
        </div>

        <button
          type="button"
          onClick={closeHint}
          className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-[var(--canvas)]"
        >
          {lang === 'fa' ? 'بستن راهنما' : 'Close'}
        </button>
      </div>
    </div>
  );
};
