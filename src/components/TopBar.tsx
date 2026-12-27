import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { ViewId } from '../types/cafe';

const NAV_LINKS: { id: ViewId; fa: string; en: string }[] = [
  { id: 'space', fa: 'فضای کافه', en: 'Space' },
  { id: 'gallery', fa: 'گالری', en: 'Gallery' },
  { id: 'menu', fa: 'منو', en: 'Menu' },
  { id: 'route', fa: 'مسیر', en: 'Route' },
  { id: 'arcade', fa: 'آرکید', en: 'Arcade' },
  { id: 'reserve', fa: 'رزرو', en: 'Reserve' },
];

export const TopBar: React.FC = () => {
  const { activeView, setActiveView, cartCount, cartTotalToman, setCartOpen, lang } = useCafe();

  const formatPrice = (toman: number) =>
    toman.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US');

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--canvas)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-14 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => setActiveView('space')}
          className="font-serif shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[var(--ink)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:text-xl"
        >
          {lang === 'fa' ? 'آتلیه لِوَن' : 'Atelier Levain'}
        </button>

        {/* Zone 2: Desktop single-line nav links (no Fal in menu names) */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => setActiveView(link.id)}
                className={`relative shrink-0 whitespace-nowrap py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {link[lang]}
                <span
                  className={`absolute right-0 -bottom-0.5 left-0 h-0.5 bg-[var(--accent)] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--ink)] px-3.5 py-1.5 text-xs font-semibold text-[var(--canvas)] transition-transform duration-150 hover:opacity-90 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:min-h-[40px] sm:px-4"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span className="tabular-nums">
              {lang === 'fa' ? 'سبد سفارش' : 'Order Bag'}
              {cartCount > 0
                ? ` (${cartCount} · ${formatPrice(cartTotalToman)} ${lang === 'fa' ? 'ت' : 'T'})`
                : ''}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
