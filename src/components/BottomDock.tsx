import React from 'react';
import { BookOpen, Calendar, Compass, Gamepad2, Images, MapPin } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { ViewId } from '../types/cafe';

const TABS: {
  id: ViewId;
  fa: string;
  en: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'space', fa: 'کافه', en: 'Space', Icon: Compass },
  { id: 'gallery', fa: 'گالری', en: 'Gallery', Icon: Images },
  { id: 'menu', fa: 'منو', en: 'Menu', Icon: BookOpen },
  { id: 'route', fa: 'مسیر', en: 'Route', Icon: MapPin },
  { id: 'arcade', fa: 'آرکید', en: 'Arcade', Icon: Gamepad2 },
  { id: 'reserve', fa: 'رزرو', en: 'Book', Icon: Calendar },
];

export const BottomDock: React.FC = () => {
  const { activeView, setActiveView, haptic, lang } = useCafe();

  return (
    <nav
      className="fixed right-0 bottom-0 left-0 z-30 border-t border-[var(--border-hairline)] bg-[var(--surface)]/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label="Mobile navigation"
    >
      <div className="grid h-12 grid-cols-6 items-center px-1">
        {TABS.map(({ id, fa, en, Icon }) => {
          const active = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                haptic('light');
                setActiveView(id);
              }}
              className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg transition-colors duration-150 active:scale-95 ${
                active
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2 : 1.5} aria-hidden="true" />
              <span className="text-[10px] font-medium whitespace-nowrap">
                {lang === 'fa' ? fa : en}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
