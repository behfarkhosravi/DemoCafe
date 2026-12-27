import React, { useState } from 'react';
import { CheckCircle2, Gamepad2, Minus, Plus, Share2, ShoppingBag, Trash2, Users, X } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { OwnerHintButton } from './OwnerHint';

export const CartDrawer: React.FC = () => {
  const {
    lang,
    cartOpen,
    setCartOpen,
    cart,
    updateCartQty,
    clearCart,
    cartTotalToman,
    activeTable,
    awardTokens,
    setActiveView,
    showToast,
  } = useCafe();

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [pickupMode, setPickupMode] = useState<'counter' | 'table'>(activeTable ? 'table' : 'counter');
  const [splitCount, setSplitCount] = useState(1);

  if (!cartOpen) return null;

  const totalCrumbReward = cart.reduce((sum, c) => sum + c.item.crumbReward * c.quantity, 0);
  const perPersonToman = Math.ceil(cartTotalToman / splitCount);
  const formatToman = (v: number) => v.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US');

  const handlePlaceOrder = () => {
    const rewardToGrant = totalCrumbReward;
    clearCart();
    setOrderPlaced(true);
    if (rewardToGrant > 0) {
      awardTokens(rewardToGrant, lang === 'fa' ? 'سفارش کافه' : 'Bakehouse Order');
    }
  };

  const handleShareSplit = async () => {
    const text =
      lang === 'fa'
        ? `دُنگ کافه آتلیه لِوَن (${splitCount} نفر): سهم هر نفر ${formatToman(perPersonToman)} تومان`
        : `Atelier Levain Table Split (${splitCount} guests): ${formatToman(perPersonToman)} Toman each`;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      showToast(lang === 'fa' ? 'متن تقسیم دُنگ کپی شد!' : 'Bill split summary copied!');
    } catch {
      showToast(text);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'fa' ? 'سبد سفارش' : 'Order bag'}
    >
      <div className="flex h-full w-full max-w-md flex-col border-s border-[var(--border-hairline)] bg-[var(--surface)]">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
              {lang === 'fa' ? 'سبد سفارش' : 'Order Bag'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderPlaced(false);
              setCartOpen(false);
            }}
            aria-label={lang === 'fa' ? 'بستن سبد' : 'Close order bag'}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {orderPlaced ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-10 w-10 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="font-serif mt-3 text-2xl font-bold text-[var(--ink)]">
                {lang === 'fa' ? 'سفارش برای باریستا ارسال شد' : 'Order Sent to Barista'}
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[var(--ink-muted)]">
                {pickupMode === 'table' && activeTable
                  ? lang === 'fa'
                    ? `در حال آماده‌سازی برای ${activeTable} · زمان تقریبی ۶ دقیقه`
                    : `Preparing for ${activeTable}. Estimated prep: 6 mins.`
                  : lang === 'fa'
                  ? 'در حال آماده‌سازی برای تحویل در پیشخوان · ۶ دقیقه'
                  : 'Preparing for counter pickup. Estimated prep: 6 mins.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderPlaced(false);
                  setCartOpen(false);
                  setActiveView('arcade');
                }}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                <Gamepad2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>{lang === 'fa' ? 'بازی در آرکید تا آماده شدن' : 'Play Arcade While Waiting'}</span>
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-2xl font-semibold text-[var(--ink)]">
                {lang === 'fa' ? 'سبد سفارش خالی است' : 'Your bag is empty'}
              </p>
              <p className="mt-2 max-w-xs text-sm text-[var(--ink-muted)]">
                {lang === 'fa'
                  ? 'نان‌های خمیرترش داغ و قهوه‌های تخصصی امروز را از منو انتخاب کنید.'
                  : 'Explore today’s fresh sourdough and specialty espresso on the menu.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  setActiveView('menu');
                }}
                className="mt-5 min-h-[44px] rounded-xl bg-[var(--ink)] px-5 py-2 text-sm font-semibold text-[var(--canvas)]"
              >
                {lang === 'fa' ? 'مشاهده منو' : 'Browse Menu'}
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Fulfillment Switcher */}
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-1">
                <button
                  type="button"
                  onClick={() => setPickupMode('counter')}
                  className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors ${
                    pickupMode === 'counter'
                      ? 'bg-[var(--ink)] text-[var(--canvas)]'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {lang === 'fa' ? 'تحویل از پیشخوان' : 'Counter Pickup'}
                </button>
                <button
                  type="button"
                  onClick={() => setPickupMode('table')}
                  className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors ${
                    pickupMode === 'table'
                      ? 'bg-[var(--ink)] text-[var(--canvas)]'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {activeTable ? activeTable : lang === 'fa' ? 'سرو روی میز' : 'Dine-In Table'}
                </button>
              </div>

              {/* Items List */}
              <div className="divide-y divide-[var(--border-hairline)]">
                {cart.map(({ id, item, quantity, milkOption, extraShot }) => {
                  const unitPrice = item.priceToman + (extraShot ? 35000 : 0);
                  return (
                    <div key={id} className="flex items-center justify-between gap-3 py-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[var(--ink)]">
                          {item.name[lang]}
                        </p>
                        {(milkOption || extraShot) && (
                          <p className="text-[11px] text-[var(--ink-muted)]">
                            {[milkOption, extraShot ? (lang === 'fa' ? 'شات اضافه' : 'Extra shot') : '']
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        )}
                        <p className="font-mono mt-0.5 text-xs tabular-nums text-[var(--ink-muted)]">
                          {formatToman(unitPrice)} {lang === 'fa' ? 'تومان' : 'T'} · +
                          {item.crumbReward * quantity} $CRUMB
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateCartQty(id, -1)}
                          aria-label={lang === 'fa' ? 'کم کردن' : 'Decrease quantity'}
                          className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                        >
                          {quantity === 1 ? (
                            <Trash2 className="h-3.5 w-3.5" />
                          ) : (
                            <Minus className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className="font-mono w-6 text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(id, 1)}
                          aria-label={lang === 'fa' ? 'افزودن' : 'Increase quantity'}
                          className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Group Table Bill Splitter */}
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink)]">
                    <Users className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>{lang === 'fa' ? 'تقسیم دُنگ میز' : 'Split Table Bill'}</span>
                  </div>
                  <OwnerHintButton hintId="table-split" />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setSplitCount(n)}
                      className={`font-mono min-h-[32px] min-w-[36px] rounded-lg px-2 text-xs font-semibold ${
                        splitCount === n
                          ? 'bg-[var(--ink)] text-[var(--canvas)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                  {splitCount > 1 && (
                    <button
                      type="button"
                      onClick={handleShareSplit}
                      className="ms-auto inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-[var(--accent-soft)] px-2.5 text-xs font-semibold text-[var(--accent)]"
                    >
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'fa' ? 'کپی سهم' : 'Share'}</span>
                    </button>
                  )}
                </div>
                {splitCount > 1 && (
                  <p className="font-mono mt-2.5 text-xs tabular-nums text-[var(--ink)]">
                    {lang === 'fa'
                      ? `سهم هر نفر: ${formatToman(perPersonToman)} تومان`
                      : `Each guest: ${formatToman(perPersonToman)} Toman`}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {cart.length > 0 && !orderPlaced && (
          <div className="border-t border-[var(--border-hairline)] bg-[var(--canvas)] p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--ink-muted)]">
                {lang === 'fa' ? 'پاداش توکن TON' : 'TON Loyalty Reward'}
              </span>
              <span className="font-mono font-semibold text-[var(--accent)]">
                +{totalCrumbReward} $CRUMB
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-base font-bold text-[var(--ink)]">
              <span>{lang === 'fa' ? 'جمع کل' : 'Total'}</span>
              <span className="font-mono tabular-nums">
                {formatToman(cartTotalToman)} {lang === 'fa' ? 'تومان' : 'Toman'}
              </span>
            </div>
            <button
              type="button"
              onClick={handlePlaceOrder}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              {lang === 'fa'
                ? `ثبت سفارش (${formatToman(cartTotalToman)} تومان)`
                : `Confirm Order (${formatToman(cartTotalToman)} T)`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
