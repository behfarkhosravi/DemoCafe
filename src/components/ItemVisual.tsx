import React, { useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { MenuItem } from '../types/cafe';

interface ItemVisualProps {
  item: MenuItem;
  className?: string;
}

export const ItemVisual: React.FC<ItemVisualProps> = ({ item, className = '' }) => {
  const { lang } = useCafe();
  const [imgFailed, setImgFailed] = useState(false);

  if (item.image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[var(--surface-muted)] ${className}`}>
        <img
          src={item.image}
          alt={item.name[lang]}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--surface-muted)] to-[var(--accent-soft)] p-6 text-center ${className}`}
    >
      <svg
        viewBox="0 0 80 80"
        className="mb-2 h-14 w-14 text-[var(--accent)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        {item.fallbackGlyph === 'matcha' ? (
          <>
            <rect x="24" y="20" width="32" height="44" rx="6" />
            <path d="M24 34h32" />
            <path d="M34 14l4 6M46 14l-4 6" />
          </>
        ) : item.fallbackGlyph === 'turkish' ? (
          <>
            <path d="M24 52c0 8 32 8 32 0l-4-20H28l-4 20z" />
            <path d="M52 38l16-8" />
            <path d="M34 22c0-4 3-6 3-10M43 22c0-4 3-6 3-10" />
          </>
        ) : (
          <>
            <circle cx="40" cy="40" r="22" />
            <path d="M26 42c6-10 22-10 28 0" />
          </>
        )}
      </svg>
      <span className="font-serif text-base font-medium text-[var(--ink)]">{item.name[lang]}</span>
      <span className="font-mono mt-1 text-[11px] text-[var(--ink-muted)]">{item.batchInfo[lang]}</span>
    </div>
  );
};
