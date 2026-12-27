import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Gift,
  Images,
  QrCode,
  X,
} from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import {
  CAFE_LOCATION,
  COUNTER_HOTSPOTS,
  CRAFT_STAGES,
  GALLERY_PHOTOS,
  HERO_CAFE_IMAGE,
  MENU_ITEMS,
} from '../data/cafeData';
import { ItemVisual } from './ItemVisual';
import { OwnerHintButton } from './OwnerHint';

export const SpatialSpaceView: React.FC = () => {
  const {
    lang,
    motionTargetRef,
    gyroActive,
    requestGyroPermission,
    setQrOpen,
    setActiveView,
    addToCart,
    stamps,
    communityGifts,
    sendCommunityGift,
    claimCommunityGift,
  } = useCafe();

  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>('spot-sourdough');
  const [activeCraftIdx, setActiveCraftIdx] = useState<number>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [giftTo, setGiftTo] = useState('');
  const [giftItem, setGiftItem] = useState(
    lang === 'fa' ? 'کورتادو سینگل‌اوریجین اتیوپی' : 'Ethiopian Guji Cortado'
  );
  const [giftNote, setGiftNote] = useState('');

  // Smooth 60fps inertial 3D camera refs (zero React re-renders during tilt/mouse move)
  const photoLayerRef = useRef<HTMLDivElement | null>(null);
  const pinsLayerRef = useRef<HTMLDivElement | null>(null);
  const currentMotionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const step = () => {
      currentMotionRef.current.x +=
        (motionTargetRef.current.x - currentMotionRef.current.x) * 0.08;
      currentMotionRef.current.y +=
        (motionTargetRef.current.y - currentMotionRef.current.y) * 0.08;

      const cx = currentMotionRef.current.x;
      const cy = currentMotionRef.current.y;

      if (photoLayerRef.current) {
        photoLayerRef.current.style.transform = `perspective(1400px) rotateY(${
          cx * 3.2
        }deg) rotateX(${-cy * 2.2}deg) translate3d(${-cx * 16}px, ${-cy * 10}px, 0) scale(1.07)`;
      }
      if (pinsLayerRef.current) {
        pinsLayerRef.current.style.transform = `translate3d(${-cx * 24}px, ${-cy * 14}px, 0)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [motionTargetRef]);

  const activeHotspot = COUNTER_HOTSPOTS.find((h) => h.id === selectedHotspotId) || null;
  const inspectedItem = activeHotspot
    ? MENU_ITEMS.find((m) => m.id === activeHotspot.menuItemId) || null
    : null;

  const activeCraft = CRAFT_STAGES[activeCraftIdx];
  const unlockedStampCount = stamps.filter((s) => s.unlocked).length;
  const previewSpaces = GALLERY_PHOTOS.slice(1, 4);

  const ArrowIcon = lang === 'fa' ? ArrowLeft : ArrowRight;

  const handleGiftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sendCommunityGift(giftTo, giftItem, giftNote)) {
      setGiftTo('');
      setGiftNote('');
    }
  };

  return (
    <div className="animate-view-enter space-y-12 pb-10">
      {/* Section 1: Cinematic 2.5D Spatial Café Stage + Counter Spotlight */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="relative min-h-[450px] overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#1f1814] sm:min-h-[530px] lg:col-span-8">
          {/* Smooth GPU-interpolated architectural room image */}
          <div
            ref={photoLayerRef}
            className="absolute inset-0 will-change-transform"
            style={{ transform: 'scale(1.07)' }}
          >
            {!heroImgFailed ? (
              <img
                src={HERO_CAFE_IMAGE}
                alt={
                  lang === 'fa'
                    ? 'فضای داخلی آتلیه لِوَن با پنجره‌های قوسی و پیشخوان چوب بلوط'
                    : 'Atelier Levain interior with arched windows and solid oak counter'
                }
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#3a2a21] to-[#17110d]" />
            )}
          </div>

          {/* Measured contrast scrim for crisp readability */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140f0c]/90 via-[#140f0c]/30 to-[#140f0c]/35"
            aria-hidden="true"
          />

          {/* Tactile interactive focus targets synced to real counter objects */}
          <div
            ref={pinsLayerRef}
            className="pointer-events-none absolute inset-0 z-10 will-change-transform"
          >
            {COUNTER_HOTSPOTS.map((spot) => {
              const isSelected = spot.id === selectedHotspotId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedHotspotId(spot.id)}
                  style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                  aria-label={spot.label[lang]}
                  className="pointer-events-auto group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
                >
                  <span className="relative flex h-10 w-10 items-center justify-center">
                    {isSelected && (
                      <span
                        className="animate-hotspot-ring absolute inset-0 rounded-full border border-white/80"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-md transition-transform duration-200 ${
                        isSelected
                          ? 'scale-125 bg-[var(--accent)]'
                          : 'bg-white/30 backdrop-blur-sm group-hover:scale-110 group-hover:bg-[var(--accent)]'
                      }`}
                    />
                  </span>
                  {isSelected && (
                    <span className="font-mono mt-0.5 block whitespace-nowrap rounded-md bg-black/70 px-2 py-0.5 text-[10px] text-white backdrop-blur-md">
                      {spot.label[lang]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Foreground Editorial Overlay */}
          <div className="pointer-events-none relative z-20 flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-200">
                <span className="font-semibold text-white">{CAFE_LOCATION.name[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{CAFE_LOCATION.address[lang]}</span>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={requestGyroPermission}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/25 bg-black/45 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md transition-colors hover:border-white/60"
                >
                  <Compass className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {gyroActive
                      ? lang === 'fa'
                        ? 'حسگر حرکت فعال'
                        : 'Motion Active'
                      : lang === 'fa'
                      ? 'حرکت سه‌بعدی فضا'
                      : 'Spatial Motion'}
                  </span>
                </button>
                <OwnerHintButton hintId="environment" />
              </div>
            </div>

            <div className="max-w-lg pt-20">
              <h1 className="font-serif text-[clamp(1.95rem,3.6vw,3rem)] leading-[1.15] font-bold text-white text-balance">
                {lang === 'fa'
                  ? 'نور صبح، عطر نان خمیرترش و یک فنجان آرامش.'
                  : 'Morning daylight, warm sourdough, and unhurried coffee craft.'}
              </h1>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-stone-200">
                {lang === 'fa'
                  ? 'با حرکت گوشی یا نشانگر موس زاویه دید داخل سالن را تغییر دهید و روی نقاط پیشخوان کلیک کنید.'
                  : 'Tilt your device or move your cursor to pan through the room, and tap any counter marker to inspect today’s batch.'}
              </p>

              <div className="pointer-events-auto mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveView('menu')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                >
                  <span>{lang === 'fa' ? 'مشاهده منو' : 'Explore Menu'}</span>
                  <ArrowIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('gallery')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/30 bg-black/35 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-black/55"
                >
                  <Images className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{lang === 'fa' ? 'گالری فضاها' : 'View Gallery'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Counter Item Inspection Card */}
        <aside className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 lg:col-span-4 lg:h-full">
          {inspectedItem ? (
            <div className="flex h-full flex-col justify-between space-y-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-[var(--accent)]">
                      {inspectedItem.batchInfo[lang]}
                    </p>
                    <h2 className="font-serif mt-1 text-2xl font-bold text-[var(--ink)]">
                      {inspectedItem.name[lang]}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedHotspotId(null)}
                    aria-label={lang === 'fa' ? 'بستن جزئیات' : 'Clear selection'}
                    className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                <ItemVisual
                  item={inspectedItem}
                  className="mt-4 aspect-[4/3] w-full rounded-xl border border-[var(--border-hairline)]"
                />

                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {inspectedItem.description[lang]}
                </p>

                <p className="mt-3 text-xs text-[var(--ink-muted)]">
                  {inspectedItem.tastingNotes[lang].join(' · ')}
                </p>
                <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
                  {lang === 'fa' ? 'آلرژن‌ها:' : 'Allergens:'}{' '}
                  {inspectedItem.allergens[lang].join('، ')}
                </p>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-base font-bold tabular-nums text-[var(--ink)]">
                    {inspectedItem.priceToman.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US')}{' '}
                    <span className="text-xs font-normal text-[var(--ink-muted)]">
                      {lang === 'fa' ? 'تومان' : 'Toman'}
                    </span>
                  </span>
                  <span className="font-mono text-xs text-[var(--accent)]">
                    +{inspectedItem.crumbReward} $CRUMB
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(inspectedItem)}
                  className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-[var(--canvas)] transition-opacity hover:opacity-90"
                >
                  {lang === 'fa' ? 'افزودن به سبد سفارش' : 'Add to Order Bag'}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <p className="font-serif text-2xl font-bold text-[var(--ink)]">
                {lang === 'fa' ? 'نقطه‌ای روی میز انتخاب کنید' : 'Select a counter marker'}
              </p>
              <p className="mt-2 max-w-xs text-sm text-[var(--ink-muted)]">
                {lang === 'fa'
                  ? 'برای دیدن زمان پخت، نت‌های طعمی و سفارش مستقیم روی دایره‌های تصویر کلیک کنید.'
                  : 'Tap any marker on the bakehouse counter to inspect fresh batches and order.'}
              </p>
            </div>
          )}
        </aside>
      </section>

      {/* Section 2: Inside the Café — Architectural Spaces Strip */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <p className="font-mono text-xs text-[var(--accent)]">
              {lang === 'fa' ? 'گالری معماری و فضاها' : 'Architectural Spaces'}
            </p>
            <h2 className="font-serif mt-1 text-2xl font-bold text-[var(--ink)] sm:text-3xl">
              {lang === 'fa' ? 'گوشه‌های زندهٔ آتلیه لِوَن' : 'Rooms Inside the Bakehouse'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setActiveView('gallery')}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <span>{lang === 'fa' ? 'مشاهده گالری کامل' : 'Open Full Gallery'}</span>
            <ArrowIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {previewSpaces.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveView('gallery')}
              className="group overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] text-start transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface-muted)]">
                <img
                  src={photo.image}
                  alt={photo.title[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5">
                <p className="font-mono text-[11px] text-[var(--accent)]">{photo.subtitle[lang]}</p>
                <h3 className="font-serif mt-1 text-xl font-bold text-[var(--ink)]">
                  {photo.title[lang]}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {photo.caption[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Section 3: 36-Hour Bakehouse Craft Story */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[var(--accent)]">
              {lang === 'fa' ? 'داستان پخت روزانه' : 'Daily Craft Cadence'} ·{' '}
              {CAFE_LOCATION.address[lang]}
            </p>
            <h2 className="font-serif mt-2 text-3xl font-bold text-[var(--ink)] text-balance">
              {lang === 'fa'
                ? '۳۶ ساعت صبر، از آسیاب سنگی تا میز شما.'
                : 'Thirty-six hours from stone mill to your table.'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
              {lang === 'fa'
                ? 'هر قرص نان دو روز پیش از رسیدن به تنور سنگی ما آغاز می‌شود. مراحل زیر را لمس کنید.'
                : 'Every loaf begins two days before meeting our stone deck oven. Explore each stage below.'}
            </p>
            <p className="font-mono mt-4 text-xs text-[var(--ink-muted)]">
              {CAFE_LOCATION.hours[lang]} · {CAFE_LOCATION.metroNote[lang]}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CRAFT_STAGES.map((stage, idx) => {
                const active = idx === activeCraftIdx;
                return (
                  <button
                    key={stage.hour.en}
                    type="button"
                    onClick={() => setActiveCraftIdx(idx)}
                    className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-start transition-colors ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]'
                        : 'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span className="font-mono block text-[11px] font-medium text-[var(--accent)]">
                      {stage.hour[lang]}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-semibold">
                      {stage.title[lang]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 border-t border-[var(--border-hairline)] pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl font-bold text-[var(--ink)]">
                  {activeCraft.title[lang]}
                </h3>
                <span className="font-mono text-xs text-[var(--accent)]">
                  {activeCraft.metric[lang]}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                {activeCraft.summary[lang]}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {activeCraft.detail[lang]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Community Gift Wall & Taste Passport */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">
                {lang === 'fa' ? 'سنت قهوه معلق' : 'Suspended Coffee Wall'}
              </p>
              <h2 className="font-serif mt-1 text-2xl font-bold text-[var(--ink)]">
                {lang === 'fa' ? 'دیوار مهربانی کافه' : 'Pass the Pastry'}
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                {lang === 'fa'
                  ? 'با ۳۵ توکن $CRUMB یک قهوه به دوست تلگرامی خود هدیه دهید یا روی دیوار مهربانی بگذارید.'
                  : 'Gift a coffee to a friend’s handle or leave a suspended espresso on the board (-35 $CRUMB).'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <OwnerHintButton hintId="community-wall" />
              <Gift className="h-5 w-5 shrink-0 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>

          <form onSubmit={handleGiftSubmit} className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              value={giftTo}
              onChange={(e) => setGiftTo(e.target.value)}
              placeholder={lang === 'fa' ? '@username یا دیوار مهربانی' : '@username or Community Board'}
              className="min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
            <select
              value={giftItem}
              onChange={(e) => setGiftItem(e.target.value)}
              className="min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink)]"
            >
              <option>
                {lang === 'fa' ? 'کورتادو سینگل‌اوریجین اتیوپی' : 'Ethiopian Guji Cortado'}
              </option>
              <option>
                {lang === 'fa' ? 'کروسان کره قهوه‌ای و هل سبز' : 'Cardamom Croissant'}
              </option>
              <option>
                {lang === 'fa' ? 'قهوه ترک روی شن داغ' : 'Sand-Brewed Turkish Coffee'}
              </option>
            </select>
            <input
              type="text"
              value={giftNote}
              onChange={(e) => setGiftNote(e.target.value)}
              placeholder={lang === 'fa' ? 'یادداشت کوتاه (اختیاری)' : 'Short note (optional)'}
              className="min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] sm:col-span-2"
            />
            <button
              type="submit"
              className="min-h-[44px] rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] sm:col-span-2"
            >
              {lang === 'fa' ? 'ارسال هدیه (-۳۵ $CRUMB)' : 'Send Gift (-35 $CRUMB)'}
            </button>
          </form>

          <div className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
            {communityGifts.slice(0, 3).map((g) => (
              <div key={g.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[var(--ink)]">
                    {g.itemName}{' '}
                    <span className="text-[var(--ink-muted)]">
                      {lang === 'fa' ? `برای ${g.toHandle}` : `for ${g.toHandle}`}
                    </span>
                  </p>
                  <p className="truncate text-xs text-[var(--ink-muted)]">
                    {lang === 'fa' ? `از ${g.fromHandle}` : `From ${g.fromHandle}`} · &ldquo;{g.note}&rdquo;
                  </p>
                </div>
                <button
                  type="button"
                  disabled={g.claimed}
                  onClick={() => claimCommunityGift(g.id)}
                  className={`min-h-[38px] shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    g.claimed
                      ? 'bg-[var(--surface-muted)] text-[var(--ink-muted)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                >
                  {g.claimed
                    ? lang === 'fa'
                      ? 'دریافت شد'
                      : 'Claimed'
                    : lang === 'fa'
                    ? 'نوش جان'
                    : 'Claim'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[var(--accent)]">
                  {lang === 'fa'
                    ? `مهرهای کلکسیونی · ${unlockedStampCount} از ۴`
                    : `Collectible Stamps · ${unlockedStampCount}/4 Collected`}
                </p>
                <h2 className="font-serif mt-1 text-2xl font-bold text-[var(--ink)]">
                  {lang === 'fa' ? 'پاسپورت دیجیتال طعم' : 'Digital Taste Passport'}
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  {lang === 'fa'
                    ? 'کدهای QR کنار ویترین کافه را اسکن کنید تا ۴ مهر تکمیل شود و دسترسی ویژه منوی VIP باز گردد.'
                    : 'Scan in-store QR tags to complete 4 stamps and unlock permanent TON VIP perks.'}
                </p>
              </div>
              <OwnerHintButton hintId="qr-scanner" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {stamps.map((stamp) => (
                <div
                  key={stamp.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    stamp.unlocked
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-dashed border-[var(--border-hairline)] bg-[var(--canvas)]'
                  }`}
                >
                  <p className="font-mono text-[11px] font-medium text-[var(--accent)]">
                    {stamp.unlocked
                      ? lang === 'fa'
                        ? 'مهر شده'
                        : 'Stamped'
                      : lang === 'fa'
                      ? 'قفل'
                      : 'Locked'}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                    {stamp.title[lang]}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    {stamp.subtitle[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <QrCode className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>{lang === 'fa' ? 'باز کردن دوربین اسکن QR' : 'Open Camera QR Scanner'}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
