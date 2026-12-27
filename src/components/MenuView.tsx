import React, { useState } from 'react';
import { Coffee, Eye, Plus, QrCode, Search, Sparkles, X } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { MENU_ITEMS } from '../data/cafeData';
import { MenuCategory, MenuItem, MoodId } from '../types/cafe';
import { ItemVisual } from './ItemVisual';
import { OwnerHintButton } from './OwnerHint';

const CATEGORIES: { id: MenuCategory; fa: string; en: string }[] = [
  { id: 'all', fa: 'همه موارد', en: 'All Items' },
  { id: 'bakery', fa: 'نان و شیرینی', en: 'Bakehouse' },
  { id: 'coffee', fa: 'قهوه و نوشیدنی', en: 'Coffee & Tea' },
  { id: 'ton-vip', fa: 'ویژه TON', en: 'TON Holders' },
];

const MOODS: { id: MoodId; fa: string; en: string }[] = [
  { id: 'all', fa: 'همه حال‌وهواها', en: 'Any Mood' },
  { id: 'morning-focus', fa: 'انرژی صبحگاهی', en: 'Morning Focus' },
  { id: 'rainy-comfort', fa: 'عصر بارانی', en: 'Rainy Afternoon' },
  { id: 'sweet-hangout', fa: 'شیرینی و گپ دوستانه', en: 'Sweet Hangout' },
];

export const MenuView: React.FC = () => {
  const { addToCart, tonWallet, setTonModalOpen, setQrOpen, activeTable, lang } = useCafe();
  const [filter, setFilter] = useState<MenuCategory>('all');
  const [mood, setMood] = useState<MoodId>('all');
  const [query, setQuery] = useState('');
  const [inspectItem, setInspectItem] = useState<MenuItem | null>(null);
  const [milkOption, setMilkOption] = useState('شیر تازه / Regular');
  const [extraShot, setExtraShot] = useState(false);

  const visibleItems = MENU_ITEMS.filter((item) => {
    const matchCat = filter === 'all' || item.category === filter;
    const matchMood = mood === 'all' || item.moods.includes(mood);
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.name.fa.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q) ||
      item.description[lang].toLowerCase().includes(q);
    return matchCat && matchMood && matchQuery;
  });

  const formatToman = (v: number) => v.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US');

  return (
    <div className="animate-view-enter space-y-6 pb-8">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs text-[var(--accent)]">
              {lang === 'fa' ? 'منوی روزانه' : 'Daily Bakehouse Menu'}
              {activeTable ? ` · ${activeTable}` : ''}
            </p>
            <OwnerHintButton hintId="menu-mood" />
          </div>
          <h1 className="font-serif mt-1 text-3xl font-bold text-[var(--ink)] sm:text-4xl">
            {lang === 'fa' ? 'نانوایی خمیرترش و اسپرسو بار' : 'Bakehouse & Espresso Bar'}
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-[var(--ink-muted)]">
            {lang === 'fa'
              ? 'حس‌وحال امروزتان را انتخاب کنید یا برای دیدن جزئیات و سفارشی‌سازی روی هر آیتم بزنید.'
              : 'Pick your mood pairing or tap any item to customize milk, extra shots, and view origin notes.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setQrOpen(true)}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
        >
          <QrCode className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
          <span>{lang === 'fa' ? 'اسکن QR آیتم' : 'Scan Item QR'}</span>
        </button>
      </div>

      {/* Search + Mood Pairing Recommender */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-4 lg:grid-cols-12 lg:items-center">
        <div className="relative lg:col-span-4">
          <Search
            className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'fa' ? 'جستجوی نان، کروسان یا قهوه...' : 'Search bread, croissant, coffee...'}
            className="min-h-[42px] w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] ps-9 pe-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:col-span-8 lg:justify-end">
          <span className="text-xs font-semibold text-[var(--ink-muted)]">
            {lang === 'fa' ? 'حس‌وحال:' : 'Mood:'}
          </span>
          {MOODS.map((m) => {
            const active = mood === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMood(m.id)}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-white'
                    : 'border border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {m[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Menu categories">
        {CATEGORIES.map((cat) => {
          const active = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(cat.id)}
              className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-150 ${
                active
                  ? 'bg-[var(--ink)] text-[var(--canvas)] shadow-sm'
                  : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {cat[lang]}
            </button>
          );
        })}
      </div>

      {/* Responsive Product Grid */}
      {visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--surface)] p-10 text-center">
          <p className="font-serif text-2xl font-semibold text-[var(--ink)]">
            {lang === 'fa' ? 'موردی با این فیلتر پیدا نشد' : 'No matching items'}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setMood('all');
              setQuery('');
            }}
            className="mt-4 min-h-[40px] rounded-lg bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--canvas)]"
          >
            {lang === 'fa' ? 'نمایش همه منو' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const isTonOnly = item.category === 'ton-vip' && !tonWallet.connected;
            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <ItemVisual item={item} className="aspect-[4/3] w-full" />

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                      <span className="font-mono text-[var(--accent)]">{item.shortTag[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">+{item.crumbReward} $CRUMB</span>
                    </div>

                    <h2 className="font-serif mt-2 text-xl font-bold text-[var(--ink)]">
                      {item.name[lang]}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {item.description[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] px-5 py-4">
                  <span className="font-mono text-sm font-bold tabular-nums text-[var(--ink)]">
                    {formatToman(item.priceToman)}{' '}
                    <span className="text-[11px] font-normal text-[var(--ink-muted)]">
                      {lang === 'fa' ? 'تومان' : 'T'}
                    </span>
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setExtraShot(false);
                        setMilkOption(lang === 'fa' ? 'شیر تازه' : 'Regular Milk');
                        setInspectItem(item);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'fa' ? 'جزئیات' : 'Details'}</span>
                    </button>

                    {isTonOnly ? (
                      <button
                        type="button"
                        onClick={() => setTonModalOpen(true)}
                        className="inline-flex min-h-[40px] items-center rounded-lg bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent)] hover:opacity-90"
                      >
                        {lang === 'fa' ? 'باز کردن با TON' : 'Unlock TON'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-[var(--ink)] px-3.5 py-2 text-xs font-semibold text-[var(--canvas)] transition-transform active:scale-95"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'fa' ? 'افزودن' : 'Add'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Item Origin, Allergen & Barista Customization Modal */}
      {inspectItem && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspect-item-title"
        >
          <div className="animate-view-enter max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:rounded-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[var(--accent)]">
                  {inspectItem.batchInfo[lang]}
                </p>
                <h2
                  id="inspect-item-title"
                  className="font-serif mt-1 text-2xl font-bold text-[var(--ink)]"
                >
                  {inspectItem.name[lang]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInspectItem(null)}
                aria-label={lang === 'fa' ? 'بستن جزئیات' : 'Close item details'}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ItemVisual
              item={inspectItem}
              className="mt-4 aspect-[4/3] w-full rounded-xl border border-[var(--border-hairline)]"
            />

            <p className="mt-4 text-sm leading-relaxed text-[var(--ink)]">
              {inspectItem.description[lang]}
            </p>

            <div className="mt-4 space-y-2 border-t border-[var(--border-hairline)] pt-4 text-sm">
              <p className="text-[var(--ink-muted)]">
                <strong className="font-semibold text-[var(--ink)]">
                  {lang === 'fa' ? 'خاستگاه و فرآیند:' : 'Origin & Craft:'}
                </strong>{' '}
                {inspectItem.originStory[lang]}
              </p>
              <p className="text-[var(--ink-muted)]">
                <strong className="font-semibold text-[var(--ink)]">
                  {lang === 'fa' ? 'نت‌های طعمی:' : 'Tasting Notes:'}
                </strong>{' '}
                {inspectItem.tastingNotes[lang].join(' · ')}
              </p>
              <p className="text-[var(--ink-muted)]">
                <strong className="font-semibold text-[var(--ink)]">
                  {lang === 'fa' ? 'آلرژن‌ها:' : 'Allergens:'}
                </strong>{' '}
                {inspectItem.allergens[lang].join('، ')}
              </p>
            </div>

            {/* Coffee Customization Controls */}
            {inspectItem.category === 'coffee' && (
              <div className="mt-4 space-y-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink)]">
                  <Coffee className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{lang === 'fa' ? 'تنظیمات باریستا' : 'Barista Customization'}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    lang === 'fa' ? 'شیر تازه' : 'Regular Milk',
                    lang === 'fa' ? 'شیر جو دوسر' : 'Oat Milk',
                    lang === 'fa' ? 'بدون شیر' : 'Black / Neat',
                  ].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setMilkOption(opt)}
                      className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        milkOption === opt
                          ? 'bg-[var(--ink)] text-[var(--canvas)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--ink)]">
                  <input
                    type="checkbox"
                    checked={extraShot}
                    onChange={(e) => setExtraShot(e.target.checked)}
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                  <span>
                    {lang === 'fa'
                      ? 'افزودن یک شات اسپرسو اضافه (+۳۵٬۰۰۰ تومان)'
                      : 'Add Extra Espresso Shot (+35,000 T)'}
                  </span>
                </label>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="font-mono text-lg font-bold tabular-nums text-[var(--ink)]">
                {formatToman(inspectItem.priceToman + (extraShot ? 35000 : 0))}{' '}
                <span className="text-xs font-normal text-[var(--ink-muted)]">
                  {lang === 'fa' ? 'تومان' : 'T'}
                </span>
              </span>
              <button
                type="button"
                onClick={() => {
                  addToCart(inspectItem, {
                    milkOption: inspectItem.category === 'coffee' ? milkOption : undefined,
                    extraShot: inspectItem.category === 'coffee' ? extraShot : false,
                  });
                  setInspectItem(null);
                }}
                className="min-h-[44px] flex-1 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                {lang === 'fa'
                  ? `افزودن به سبد (+${inspectItem.crumbReward} $CRUMB)`
                  : `Add to Bag (+${inspectItem.crumbReward} $CRUMB)`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
