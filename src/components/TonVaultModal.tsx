import React from 'react';
import { CheckCircle2, Coins, LogOut, ShieldCheck, Wallet, X } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { OwnerHintButton } from './OwnerHint';

const PERKS = [
  {
    id: 'perk-espresso',
    fa: 'کورتادو یا قهوه ترک رایگان',
    en: 'Free Cortado or Turkish Coffee',
    cost: 50,
    noteFa: 'قابل استفاده در تمام ساعات کافه',
    noteEn: 'Valid any time at the Espresso Bar',
  },
  {
    id: 'perk-croissant',
    fa: 'کروسان داغ کره و هل',
    en: 'Warm Cardamom Croissant',
    cost: 40,
    noteFa: 'تحویل اولویت‌دار از بچ بعدی فر',
    noteEn: 'Priority pull from next oven batch',
  },
  {
    id: 'perk-boule',
    fa: 'یک قرص کامل نان خمیرترش لِوَن',
    en: 'Whole Heritage Levain Boule',
    cost: 90,
    noteFa: 'همراه با برش دلخواه نانوا',
    noteEn: 'Includes custom baker slicing',
  },
];

export const TonVaultModal: React.FC = () => {
  const {
    lang,
    tonModalOpen,
    setTonModalOpen,
    tonWallet,
    openTonConnect,
    linkDemoTonWallet,
    disconnectTonWallet,
    tokens,
    ledger,
    redeemTokens,
    pendingReward,
    setActiveView,
  } = useCafe();

  if (!tonModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ton-vault-title"
    >
      <div className="animate-view-enter max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:rounded-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-mono text-xs text-[var(--accent)]">
                {lang === 'fa' ? 'باشگاه وفاداری تلگرام TON' : 'Telegram TON Loyalty'}
              </p>
              <OwnerHintButton hintId="ton-loyalty" />
            </div>
            <h2 id="ton-vault-title" className="font-serif mt-1 text-2xl font-bold text-[var(--ink)]">
              {lang === 'fa' ? 'کیف‌پول توکن $CRUMB' : '$CRUMB Token Vault'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setTonModalOpen(false)}
            aria-label={lang === 'fa' ? 'بستن کیف‌پول' : 'Close TON Vault'}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {pendingReward && !tonWallet.connected && (
          <div className="mt-4 rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] p-3.5 text-xs text-[var(--ink)]">
            {lang === 'fa'
              ? `برای دریافت +${pendingReward.amount} $CRUMB (${pendingReward.reason}) کیف‌پول TON تلگرام را متصل کنید.`
              : `Connect your TON Wallet below to claim your pending +${pendingReward.amount} $CRUMB (${pendingReward.reason}).`}
          </div>
        )}

        <div className="mt-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-5">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="text-xs text-[var(--ink-muted)]">
                {lang === 'fa' ? 'موجودی فعلی شما' : 'Available Balance'}
              </p>
              <p className="font-mono mt-1 text-3xl font-bold tabular-nums text-[var(--ink)]">
                {tokens} <span className="text-base text-[var(--accent)]">$CRUMB</span>
              </p>
            </div>
            <Coins className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
          </div>

          {tonWallet.connected ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
              <div className="flex items-center gap-2 text-xs text-[var(--ink)]">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span className="font-mono">
                  {tonWallet.walletName} · {tonWallet.shortAddress}
                </span>
              </div>
              <button
                type="button"
                onClick={disconnectTonWallet}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'fa' ? 'قطع اتصال' : 'Disconnect'}</span>
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                {lang === 'fa'
                  ? 'برای دریافت توکن‌های جایزه، خواندن فال قهوه با هوش مصنوعی و دریافت آیتم‌های رایگان، اتصال کیف‌پول TON الزامی است.'
                  : 'A connected TON Wallet is required to earn $CRUMB rewards, unlock AI Fāl-e Ghahveh, and redeem perks.'}
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={openTonConnect}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
                >
                  <Wallet className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'fa' ? 'اتصال کیف‌پول TON' : 'Connect TON Wallet'}</span>
                </button>
                <button
                  type="button"
                  onClick={linkDemoTonWallet}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                >
                  <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{lang === 'fa' ? 'اتصال آزمایشی (دمو)' : 'Demo TON Wallet'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-[var(--ink)]">
              {lang === 'fa' ? 'جوایز و تخفیف‌ها' : 'Redeem Perks'}
            </h3>
            <button
              type="button"
              onClick={() => {
                setTonModalOpen(false);
                setActiveView('arcade');
              }}
              className="text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              {lang === 'fa' ? 'رفتن به آرکید ←' : 'Open Arcade →'}
            </button>
          </div>
          <div className="mt-3 divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] px-4">
            {PERKS.map((perk) => (
              <div key={perk.id} className="flex items-center justify-between gap-3 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">{perk[lang]}</p>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {lang === 'fa' ? perk.noteFa : perk.noteEn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => redeemTokens(perk.cost, perk[lang])}
                  className="font-mono min-h-[38px] shrink-0 rounded-lg bg-[var(--ink)] px-3 py-1.5 text-xs font-semibold text-[var(--canvas)] hover:opacity-90"
                >
                  {perk.cost} $CRUMB
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h3 className="font-serif text-lg font-bold text-[var(--ink)]">
            {lang === 'fa' ? 'تاریخچه تراکنش‌ها' : 'Recent Ledger'}
          </h3>
          <div className="mt-2 max-h-36 space-y-2 overflow-y-auto pe-1">
            {ledger.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between text-xs text-[var(--ink-muted)]"
              >
                <span className="truncate pe-3">
                  {tx.label} · {tx.timestamp}
                </span>
                <span
                  className={`font-mono shrink-0 font-semibold tabular-nums ${
                    tx.amount >= 0 ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                  }`}
                >
                  {tx.amount >= 0 ? `+${tx.amount}` : tx.amount} $CRUMB
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
