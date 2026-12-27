import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { GALLERY_PHOTOS } from '../data/cafeData';
import { GalleryPhoto } from '../types/cafe';
import { OwnerHintButton } from './OwnerHint';

type GalleryFilter = 'all' | 'spaces' | 'craft';

export const GalleryView: React.FC = () => {
  const { lang, setActiveView } = useCafe();
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const visiblePhotos = GALLERY_PHOTOS.filter(
    (p) => filter === 'all' || p.category === filter
  );

  const activePhoto: GalleryPhoto | null =
    lightboxIndex !== null && visiblePhotos[lightboxIndex] ? visiblePhotos[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + (lang === 'fa' ? -1 : 1) + visiblePhotos.length) % visiblePhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + (lang === 'fa' ? 1 : -1) + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePhotos.length, lang]);

  const ArrowIcon = lang === 'fa' ? ArrowLeft : ArrowRight;

  return (
    <div className="animate-view-enter space-y-6 pb-10">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs text-[var(--accent)]">
              {lang === 'fa' ? 'معماری، فضاها و نوشیدنی‌ها' : 'Architecture, Rooms & Craft'}
            </p>
            <OwnerHintButton hintId="gallery" />
          </div>
          <h1 className="font-serif mt-1 text-3xl font-bold text-[var(--ink)] sm:text-4xl">
            {lang === 'fa' ? 'گالری فضای آتلیه لِوَن' : 'Inside Atelier Levain'}
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-[var(--ink-muted)]">
            {lang === 'fa'
              ? 'نگاهی نزدیک به تالار اصلی، پیشخوان اسپرسو، حیاط درختان زیتون و تنور سنگی کافه.'
              : 'Explore the sunlit hall, walnut espresso bar, olive courtyard, and stone-deck hearth.'}
          </p>
        </div>

        {/* Filter tabs */}
        <div className="inline-flex self-start rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-1">
          {[
            { id: 'all' as GalleryFilter, fa: 'همه عکس‌ها', en: 'All' },
            { id: 'spaces' as GalleryFilter, fa: 'فضای کافه', en: 'Spaces' },
            { id: 'craft' as GalleryFilter, fa: 'قهوه و نان', en: 'Craft' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIndex(null);
                }}
                className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--canvas)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Architectural Bento Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo, idx) => {
          const isWide = photo.aspect === 'wide' && filter === 'all';
          const failed = failedIds[photo.id];
          return (
            <article
              key={photo.id}
              className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] transition-transform duration-200 hover:-translate-y-1 ${
                isWide ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block w-full overflow-hidden bg-[var(--surface-muted)] text-start focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <div className={isWide ? 'aspect-[16/9] w-full' : 'aspect-[4/3] w-full'}>
                  {!failed ? (
                    <img
                      src={photo.image}
                      alt={photo.title[lang]}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedIds((prev) => ({ ...prev, [photo.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[var(--surface-muted)] text-sm text-[var(--ink-muted)]">
                      {photo.title[lang]}
                    </div>
                  )}
                </div>
                <span
                  className="absolute end-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-90 backdrop-blur-sm transition-transform duration-150 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <Expand className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-[11px] text-[var(--accent)]">
                    {photo.subtitle[lang]}
                  </p>
                  <h2 className="font-serif mt-1 text-xl font-bold text-[var(--ink)]">
                    {photo.title[lang]}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {photo.caption[lang]}
                  </p>
                </div>

                {photo.linkedView && (
                  <div className="mt-4 border-t border-[var(--border-hairline)] pt-3">
                    <button
                      type="button"
                      onClick={() => setActiveView(photo.linkedView!)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>
                        {photo.linkedView === 'reserve'
                          ? lang === 'fa'
                            ? 'رزرو میز در این فضا'
                            : 'Book This Space'
                          : lang === 'fa'
                          ? 'مشاهده در منو'
                          : 'View on Menu'}
                      </span>
                      <ArrowIcon className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="animate-view-enter relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#17110d] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={lang === 'fa' ? 'بستن گالری' : 'Close lightbox'}
              className="absolute top-3 end-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/85"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <img
                src={activePhoto.image}
                alt={activePhoto.title[lang]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length)
                }
                aria-label={lang === 'fa' ? 'تصویر قبلی' : 'Previous photo'}
                className="absolute top-1/2 start-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm hover:bg-black/85"
              >
                {lang === 'fa' ? (
                  <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                ) : (
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                )}
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                aria-label={lang === 'fa' ? 'تصویر بعدی' : 'Next photo'}
                className="absolute top-1/2 end-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm hover:bg-black/85"
              >
                {lang === 'fa' ? (
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                ) : (
                  <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 p-5 sm:p-6">
              <div>
                <p className="font-mono text-xs text-[var(--accent)]">
                  {activePhoto.subtitle[lang]} · {lightboxIndex + 1} / {visiblePhotos.length}
                </p>
                <h2 id="lightbox-title" className="font-serif mt-1 text-2xl font-bold text-white">
                  {activePhoto.title[lang]}
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-stone-300">{activePhoto.caption[lang]}</p>
              </div>

              {activePhoto.linkedView && (
                <button
                  type="button"
                  onClick={() => {
                    const target = activePhoto.linkedView!;
                    setLightboxIndex(null);
                    setActiveView(target);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
                >
                  <span>
                    {activePhoto.linkedView === 'reserve'
                      ? lang === 'fa'
                        ? 'رزرو میز'
                        : 'Reserve Seat'
                      : lang === 'fa'
                      ? 'مشاهده منو'
                      : 'Explore Menu'}
                  </span>
                  <ArrowIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
