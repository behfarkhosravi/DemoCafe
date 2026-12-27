import React from 'react';
import {
  Globe,
  HelpCircle,
  Moon,
  QrCode,
  Send,
  Sun,
  Volume2,
  VolumeX,
  Wallet,
} from 'lucide-react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { ArcadeView } from './components/ArcadeView';
import { BottomDock } from './components/BottomDock';
import { CartDrawer } from './components/CartDrawer';
import { GalleryView } from './components/GalleryView';
import { MenuView } from './components/MenuView';
import { OwnerHintButton, OwnerHintModal } from './components/OwnerHint';
import { QRScannerModal } from './components/QRScannerModal';
import { ReserveView } from './components/ReserveView';
import { RouteView } from './components/RouteView';
import { SpatialSpaceView } from './components/SpatialSpaceView';
import { TonVaultModal } from './components/TonVaultModal';
import { TopBar } from './components/TopBar';
import { CafeProvider, useCafe } from './context/CafeContext';

const WorkspaceBar: React.FC = () => {
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
    hintsEnabled,
    toggleHintsEnabled,
    soundscapeOn,
    toggleSoundscape,
    tgUser,
    toggleSimulatedTelegram,
    tonWallet,
    tokens,
    setQrOpen,
    setTonModalOpen,
  } = useCafe();

  return (
    <section
      aria-label={lang === 'fa' ? 'ابزارهای سریع' : 'Quick controls'}
      className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3.5"
    >
      {/* Left: Telegram greeting */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="text-xs font-semibold text-[var(--ink)] sm:text-sm">
          {tgUser
            ? lang === 'fa'
              ? `سلام ${tgUser.username ? `@${tgUser.username}` : tgUser.firstName}`
              : `Hello ${tgUser.username ? `@${tgUser.username}` : tgUser.firstName}`
            : lang === 'fa'
            ? 'خوش آمدید به آتلیه لِوَن'
            : 'Welcome to Atelier Levain'}
        </span>
        <button
          type="button"
          onClick={toggleSimulatedTelegram}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)]"
        >
          <Send className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span>
            {tgUser?.isSimulated
              ? lang === 'fa'
                ? 'خروج از پیش‌نمایش'
                : 'Exit Preview'
              : lang === 'fa'
              ? 'پیش‌نمایش تلگرام'
              : 'Telegram Preview'}
          </span>
        </button>
        <OwnerHintButton hintId="telegram" />
      </div>

      {/* Right: Clean quiet utility controls */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={toggleLang}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
        >
          <Globe className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
          <span>{lang === 'fa' ? 'FA / EN' : 'EN / FA'}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
        >
          {theme === 'morning' ? (
            <>
              <Sun className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
              <span>{lang === 'fa' ? 'روز' : 'Morning'}</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
              <span>{lang === 'fa' ? 'عصر' : 'Evening'}</span>
            </>
          )}
        </button>

        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            onClick={toggleSoundscape}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              soundscapeOn
                ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
            }`}
          >
            {soundscapeOn ? (
              <Volume2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {lang === 'fa' ? 'صدای فضا' : 'Ambience'}
            </span>
          </button>
          <OwnerHintButton hintId="soundscape" />
        </div>

        <button
          type="button"
          onClick={() => setQrOpen(true)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
        >
          <QrCode className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} aria-hidden="true" />
          <span>{lang === 'fa' ? 'اسکن QR' : 'Scan QR'}</span>
        </button>

        <button
          type="button"
          onClick={() => setTonModalOpen(true)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] transition-opacity hover:opacity-90"
        >
          <Wallet className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-mono tabular-nums">
            {tonWallet.connected
              ? `${tokens} $CRUMB · ${tonWallet.shortAddress}`
              : `${tokens} $CRUMB · TON`}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleHintsEnabled}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
            hintsEnabled
              ? 'bg-[var(--ink)] text-[var(--canvas)]'
              : 'border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <HelpCircle className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span>{lang === 'fa' ? 'نکات ایده' : 'Demo Notes'}</span>
        </button>
      </div>
    </section>
  );
};

const CafeShell: React.FC = () => {
  const { activeView, toastMessage } = useCafe();

  return (
    <div className="relative min-h-dvh text-[var(--ink)]">
      <AmbientBackdrop />
      <TopBar />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-14 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--canvas)] shadow-lg sm:top-16"
        >
          {toastMessage}
        </div>
      )}

      <main className="relative z-10 mx-auto max-w-[1200px] px-4 pt-4 pb-20 sm:px-6 sm:pt-5 md:pb-12 lg:px-8">
        <WorkspaceBar />
        {activeView === 'space' && <SpatialSpaceView />}
        {activeView === 'gallery' && <GalleryView />}
        {activeView === 'menu' && <MenuView />}
        {activeView === 'route' && <RouteView />}
        {activeView === 'arcade' && <ArcadeView />}
        {activeView === 'reserve' && <ReserveView />}
      </main>

      <BottomDock />
      <CartDrawer />
      <QRScannerModal />
      <TonVaultModal />
      <OwnerHintModal />
    </div>
  );
};

export default function App() {
  return (
    <CafeProvider>
      <CafeShell />
    </CafeProvider>
  );
}
