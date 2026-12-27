import React, { useCallback, useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { Camera, CheckCircle2, QrCode, X } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { MENU_ITEMS } from '../data/cafeData';
import { MenuItem } from '../types/cafe';
import { ItemVisual } from './ItemVisual';
import { OwnerHintButton } from './OwnerHint';

export const QRScannerModal: React.FC = () => {
  const {
    lang,
    qrOpen,
    setQrOpen,
    addToCart,
    setActiveTable,
    setActiveView,
    unlockStampByQr,
    awardTokens,
    showToast,
  } = useCafe();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scannedItem, setScannedItem] = useState<MenuItem | null>(null);
  const [scannedTable, setScannedTable] = useState<string | null>(null);
  const [rawResult, setRawResult] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const processQrPayload = useCallback(
    (payload: string) => {
      const code = payload.trim().toUpperCase();
      setRawResult(code);
      setScannedItem(null);
      setScannedTable(null);

      if (code === 'MENU:FULL') {
        setQrOpen(false);
        setActiveView('menu');
        showToast(lang === 'fa' ? 'منوی کامل کافه باز شد' : 'Opened full Bakehouse Menu');
        return;
      }

      if (code.startsWith('TABLE:')) {
        const tableNum = code.replace('TABLE:', '').padStart(2, '0');
        const label = lang === 'fa' ? `میز شماره ${tableNum}` : `Table #${tableNum}`;
        setActiveTable(label);
        setScannedTable(label);
        stopCamera();
        return;
      }

      const matched = MENU_ITEMS.find((item) => item.qrCode === code);
      if (matched) {
        setScannedItem(matched);
        const unlocked = unlockStampByQr(code);
        awardTokens(
          10,
          unlocked
            ? `${lang === 'fa' ? 'مهر جدید' : 'Stamp'}: ${unlocked.title[lang]}`
            : `QR: ${matched.name[lang]}`
        );
        stopCamera();
      }
    },
    [setQrOpen, setActiveView, showToast, lang, setActiveTable, unlockStampByQr, awardTokens, stopCamera]
  );

  useEffect(() => {
    if (!qrOpen) {
      stopCamera();
      return;
    }

    setCameraError(null);
    setScannedItem(null);
    setScannedTable(null);
    setRawResult(null);

    const tg = (
      window as unknown as {
        Telegram?: {
          WebApp?: {
            showScanQrPopup?: (
              params: { text: string },
              cb: (data: string) => boolean | void
            ) => void;
          };
        };
      }
    ).Telegram?.WebApp;

    if (tg?.showScanQrPopup) {
      try {
        tg.showScanQrPopup(
          {
            text:
              lang === 'fa'
                ? 'دوربین را روی تگ نان یا کد میز بگیرید'
                : 'Point at a pastry tag or table tent',
          },
          (data) => {
            processQrPayload(data);
            return true;
          }
        );
      } catch {
        // Fallback to WebRTC
      }
    }

    let cancelled = false;

    const startCamera = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError(
          lang === 'fa'
            ? 'دوربین در این مرورگر در دسترس نیست. از دکمه‌های تست پایین استفاده کنید.'
            : 'Camera unavailable here. Use a sample QR tag below.'
        );
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        const scanLoop = () => {
          if (cancelled) return;
          const video = videoRef.current;
          const canvas = canvasRef.current;
          if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
              const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const decoded = jsQR(imgData.data, imgData.width, imgData.height);
              if (decoded?.data) {
                processQrPayload(decoded.data);
                return;
              }
            }
          }
          rafRef.current = requestAnimationFrame(scanLoop);
        };
        rafRef.current = requestAnimationFrame(scanLoop);
      } catch {
        setCameraError(
          lang === 'fa'
            ? 'دسترسی دوربین تایید نشد. با تگ‌های نمونهٔ پایین اسکن را آزمایش کنید.'
            : 'Camera permission denied. Test with sample QR tags below.'
        );
      }
    };

    startCamera();
    return () => {
      cancelled = true;
      stopCamera();
    };
  }, [qrOpen, stopCamera, processQrPayload, lang]);

  if (!qrOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div className="animate-view-enter max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:rounded-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-mono text-xs text-[var(--accent)]">
                {lang === 'fa' ? 'اسکنر دوربین' : 'Camera Scanner'}
              </p>
              <OwnerHintButton hintId="qr-scanner" />
            </div>
            <h2 id="qr-modal-title" className="font-serif mt-1 text-2xl font-bold text-[var(--ink)]">
              {lang === 'fa' ? 'اسکن کد QR منو یا میز' : 'Scan Menu or Table QR'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setQrOpen(false)}
            aria-label={lang === 'fa' ? 'بستن اسکنر' : 'Close QR scanner'}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!scannedItem && !scannedTable && (
          <div className="relative mt-4 flex h-60 w-full items-center justify-center overflow-hidden rounded-2xl bg-stone-950">
            <video ref={videoRef} playsInline muted className="h-full w-full object-cover" />
            <canvas ref={canvasRef} className="hidden" />
            <div
              className="pointer-events-none absolute h-40 w-40 rounded-2xl border-2 border-[var(--accent)]"
              style={{ boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.45)' }}
              aria-hidden="true"
            />
            {cameraError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-900/92 p-5 text-center text-white">
                <Camera className="mb-2 h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-stone-200">{cameraError}</p>
              </div>
            )}
          </div>
        )}

        {scannedItem && (
          <div className="mt-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <ItemVisual
              item={scannedItem}
              className="aspect-[4/3] w-full rounded-xl border border-[var(--border-hairline)]"
            />
            <p className="font-mono mt-3 text-xs text-[var(--accent)]">
              {scannedItem.batchInfo[lang]}
            </p>
            <h3 className="font-serif mt-1 text-xl font-bold text-[var(--ink)]">
              {scannedItem.name[lang]}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
              {scannedItem.originStory[lang]}
            </p>
            <p className="mt-2 text-xs text-[var(--ink-muted)]">
              {lang === 'fa' ? 'آلرژن‌ها:' : 'Allergens:'} {scannedItem.allergens[lang].join('، ')}
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  addToCart(scannedItem);
                  setQrOpen(false);
                }}
                className="min-h-[44px] flex-1 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
              >
                {lang === 'fa'
                  ? `افزودن (${scannedItem.priceToman.toLocaleString('fa-IR')} ت)`
                  : `Add (${scannedItem.priceToman.toLocaleString('en-US')} T)`}
              </button>
              <button
                type="button"
                onClick={() => {
                  setScannedItem(null);
                  setRawResult(null);
                }}
                className="min-h-[44px] rounded-xl border border-[var(--border-hairline)] px-3 py-2 text-xs font-medium text-[var(--ink)]"
              >
                {lang === 'fa' ? 'اسکن مجدد' : 'Scan Again'}
              </button>
            </div>
          </div>
        )}

        {scannedTable && (
          <div className="mt-4 rounded-2xl border border-[var(--accent)] bg-[var(--accent-soft)] p-5 text-center">
            <CheckCircle2 className="mx-auto h-7 w-7 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="font-serif mt-2 text-2xl font-bold text-[var(--ink)]">
              {scannedTable} {lang === 'fa' ? 'متصل شد' : 'Linked'}
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {lang === 'fa'
                ? `سفارش‌های شما از منو مستقیم به ${scannedTable} آورده می‌شوند.`
                : `Orders placed from the Menu will be delivered straight to ${scannedTable}.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setQrOpen(false);
                setActiveView('menu');
              }}
              className="mt-4 min-h-[44px] w-full rounded-xl bg-[var(--ink)] px-4 py-2 text-sm font-semibold text-[var(--canvas)]"
            >
              {lang === 'fa' ? 'باز کردن منوی میز' : 'Browse Table Menu'}
            </button>
          </div>
        )}

        {rawResult && !scannedItem && !scannedTable && (
          <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-xs text-[var(--ink)]">
            {lang === 'fa' ? 'کد خوانده‌شده:' : 'Decoded:'} <span className="font-mono">{rawResult}</span>
          </div>
        )}

        <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
          <p className="font-mono text-[11px] text-[var(--ink-muted)]">
            {lang === 'fa' ? 'تست سریع بدون دوربین:' : 'Test QR tags without camera:'}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {[
              { code: 'ITEM:SOURDOUGH', fa: 'تگ نان سنتی', en: 'Sourdough Tag' },
              { code: 'ITEM:CORTADO', fa: 'کارت کورتادو', en: 'Cortado Card' },
              { code: 'ITEM:TURKISH', fa: 'قهوه ترک روی شن', en: 'Turkish Coffee' },
              { code: 'ITEM:BRIOCHE', fa: 'پسته زعفران VIP', en: 'Saffron VIP' },
              { code: 'TABLE:04', fa: 'میز شماره ۴', en: 'Table #04' },
              { code: 'MENU:FULL', fa: 'منوی کامل', en: 'Full Menu' },
            ].map((sample) => (
              <button
                key={sample.code}
                type="button"
                onClick={() => processQrPayload(sample.code)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{sample[lang]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
