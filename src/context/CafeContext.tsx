import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { TonConnectUI } from '@tonconnect/ui';
import {
  INITIAL_COMMUNITY_GIFTS,
  INITIAL_STAMPS,
  MENU_ITEMS,
} from '../data/cafeData';
import {
  CartItem,
  CommunityGift,
  Lang,
  LoyaltyTransaction,
  MenuItem,
  OwnerHintId,
  PassportStamp,
  ReservationRecord,
  TelegramUserInfo,
  ThemeMode,
  TonWalletState,
  ViewId,
} from '../types/cafe';

interface PendingReward {
  amount: number;
  reason: string;
}

interface CafeContextValue {
  lang: Lang;
  toggleLang: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  activeView: ViewId;
  setActiveView: (view: ViewId) => void;
  hintsEnabled: boolean;
  toggleHintsEnabled: () => void;
  activeHintId: OwnerHintId | null;
  openHint: (id: OwnerHintId) => void;
  closeHint: () => void;
  motionTargetRef: React.MutableRefObject<{ x: number; y: number }>;
  gyroActive: boolean;
  requestGyroPermission: () => void;
  soundscapeOn: boolean;
  toggleSoundscape: () => void;
  tgUser: TelegramUserInfo | null;
  toggleSimulatedTelegram: () => void;
  haptic: (style?: 'light' | 'medium' | 'heavy') => void;
  tonWallet: TonWalletState;
  openTonConnect: () => void;
  linkDemoTonWallet: () => void;
  disconnectTonWallet: () => void;
  tokens: number;
  ledger: LoyaltyTransaction[];
  awardTokens: (amount: number, reason: string) => boolean;
  redeemTokens: (cost: number, reason: string) => boolean;
  pendingReward: PendingReward | null;
  cart: CartItem[];
  addToCart: (item: MenuItem, opts?: { qty?: number; milkOption?: string; extraShot?: boolean }) => void;
  updateCartQty: (cartLineId: string, delta: number) => void;
  clearCart: () => void;
  cartTotalToman: number;
  cartCount: number;
  activeTable: string | null;
  setActiveTable: (table: string | null) => void;
  stamps: PassportStamp[];
  unlockStampByQr: (qrCode: string) => PassportStamp | null;
  communityGifts: CommunityGift[];
  sendCommunityGift: (toHandle: string, itemName: string, note: string) => boolean;
  claimCommunityGift: (giftId: string) => void;
  reservations: ReservationRecord[];
  addReservation: (record: Omit<ReservationRecord, 'id' | 'createdAt'>) => void;
  arcadeBest: { ovenRush: number; baristaPour: number };
  updateArcadeBest: (game: 'ovenRush' | 'baristaPour', score: number) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  qrOpen: boolean;
  setQrOpen: (open: boolean) => void;
  tonModalOpen: boolean;
  setTonModalOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const CafeContext = createContext<CafeContextValue | null>(null);

const STORAGE_KEY = 'atelier_levain_v3';

interface StoredState {
  lang: Lang;
  theme: ThemeMode;
  hintsEnabled: boolean;
  tokens: number;
  ledger: LoyaltyTransaction[];
  stamps: PassportStamp[];
  communityGifts: CommunityGift[];
  reservations: ReservationRecord[];
  arcadeBest: { ovenRush: number; baristaPour: number };
  demoWalletAddress: string | null;
  simulatedTg: boolean;
  activeTable: string | null;
}

function loadStoredState(): Partial<StoredState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return {
      lang: parsed.lang === 'en' ? 'en' : 'fa',
      theme: parsed.theme === 'golden' ? 'golden' : 'morning',
      hintsEnabled: typeof parsed.hintsEnabled === 'boolean' ? parsed.hintsEnabled : true,
      tokens: typeof parsed.tokens === 'number' && Number.isFinite(parsed.tokens) ? parsed.tokens : undefined,
      ledger: Array.isArray(parsed.ledger) ? parsed.ledger : undefined,
      stamps: Array.isArray(parsed.stamps) ? parsed.stamps : undefined,
      communityGifts: Array.isArray(parsed.communityGifts) ? parsed.communityGifts : undefined,
      reservations: Array.isArray(parsed.reservations) ? parsed.reservations : undefined,
      arcadeBest:
        parsed.arcadeBest && typeof parsed.arcadeBest === 'object'
          ? {
              ovenRush: Number(parsed.arcadeBest.ovenRush) || 0,
              baristaPour: Number(parsed.arcadeBest.baristaPour) || 0,
            }
          : undefined,
      demoWalletAddress:
        typeof parsed.demoWalletAddress === 'string' ? parsed.demoWalletAddress : null,
      simulatedTg: Boolean(parsed.simulatedTg),
      activeTable: typeof parsed.activeTable === 'string' ? parsed.activeTable : null,
    };
  } catch {
    return {};
  }
}

function shortenAddress(addr: string): string {
  if (addr.length <= 12) return addr;
  return `${addr.slice(0, 5)}…${addr.slice(-4)}`;
}

export const CafeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = loadStoredState();

  const [lang, setLang] = useState<Lang>(initial.lang ?? 'fa');
  const [theme, setTheme] = useState<ThemeMode>(initial.theme ?? 'morning');
  const [activeView, setActiveView] = useState<ViewId>('space');
  const [hintsEnabled, setHintsEnabled] = useState<boolean>(initial.hintsEnabled ?? true);
  const [activeHintId, setActiveHintId] = useState<OwnerHintId | null>(null);

  // Ref-based continuous spatial motion target (zero React re-renders per pointer/gyro event)
  const motionTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [gyroActive, setGyroActive] = useState(false);

  const [soundscapeOn, setSoundscapeOn] = useState(false);
  const soundNodesRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);

  const [tgUser, setTgUser] = useState<TelegramUserInfo | null>(null);
  const [simulatedTg, setSimulatedTg] = useState<boolean>(initial.simulatedTg ?? false);

  const [tonWallet, setTonWallet] = useState<TonWalletState>(() =>
    initial.demoWalletAddress
      ? {
          connected: true,
          address: initial.demoWalletAddress,
          shortAddress: shortenAddress(initial.demoWalletAddress),
          walletName: 'TON Space (Demo)',
        }
      : { connected: false, address: null, shortAddress: null, walletName: null }
  );

  const [tokens, setTokens] = useState<number>(initial.tokens ?? 85);
  const [ledger, setLedger] = useState<LoyaltyTransaction[]>(
    initial.ledger ?? [
      {
        id: 'init-1',
        label: 'خوش‌آمدگویی آتلیه لِوَن',
        amount: 85,
        timestamp: 'امروز',
      },
    ]
  );
  const [pendingReward, setPendingReward] = useState<PendingReward | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeTable, setActiveTable] = useState<string | null>(initial.activeTable ?? null);
  const [stamps, setStamps] = useState<PassportStamp[]>(initial.stamps ?? INITIAL_STAMPS);
  const [communityGifts, setCommunityGifts] = useState<CommunityGift[]>(
    initial.communityGifts ?? INITIAL_COMMUNITY_GIFTS
  );
  const [reservations, setReservations] = useState<ReservationRecord[]>(initial.reservations ?? []);
  const [arcadeBest, setArcadeBest] = useState<{ ovenRush: number; baristaPour: number }>(
    initial.arcadeBest ?? { ovenRush: 0, baristaPour: 0 }
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [tonModalOpen, setTonModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const tonConnectRef = useRef<TonConnectUI | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const haptic = useCallback((style: 'light' | 'medium' | 'heavy' = 'light') => {
    try {
      const tg = (
        window as unknown as {
          Telegram?: { WebApp?: { HapticFeedback?: { impactOccurred: (s: string) => void } } };
        }
      ).Telegram?.WebApp;
      tg?.HapticFeedback?.impactOccurred(style);
    } catch {
      // Ignore outside Telegram
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'golden') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Smooth passive pointer + gyroscope + touch listener feeding motionTargetRef
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let usingGyro = false;

    const handlePointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch' && usingGyro) return;
      const x = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
      const y = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));
      motionTargetRef.current.x = x;
      motionTargetRef.current.y = y;
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      if (!usingGyro) {
        usingGyro = true;
        setGyroActive(true);
      }
      motionTargetRef.current.x = Math.max(-1, Math.min(1, e.gamma / 24));
      motionTargetRef.current.y = Math.max(-1, Math.min(1, (e.beta - 42) / 24));
    };

    window.addEventListener('pointermove', handlePointer, { passive: true });
    window.addEventListener('deviceorientation', handleOrientation, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointer);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  const requestGyroPermission = useCallback(async () => {
    try {
      const DevOrient = DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (typeof DevOrient?.requestPermission === 'function') {
        const result = await DevOrient.requestPermission();
        if (result === 'granted') {
          setGyroActive(true);
          showToast(lang === 'fa' ? 'حسگر حرکتی موبایل فعال شد!' : 'Mobile motion sensor active!');
        }
      } else {
        showToast(
          lang === 'fa'
            ? 'گوشی را تکان دهید یا نشانگر موس را حرکت دهید'
            : 'Tilt your phone or move cursor to explore depth'
        );
      }
    } catch {
      showToast(lang === 'fa' ? 'با لمس یا موس فضا را جابه‌جا کنید' : 'Move cursor or touch to pan');
    }
  }, [lang, showToast]);

  const toggleSoundscape = useCallback(() => {
    if (soundscapeOn) {
      if (soundNodesRef.current) {
        soundNodesRef.current.ctx.close().catch(() => {});
        soundNodesRef.current = null;
      }
      setSoundscapeOn(false);
      showToast(lang === 'fa' ? 'صدای محیط کافه خاموش شد' : 'Café ambience muted');
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = data[i];
        data[i] *= 1.8;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 520;

      const gain = ctx.createGain();
      gain.gain.value = 0.09;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();

      soundNodesRef.current = { ctx, gain };
      setSoundscapeOn(true);
      showToast(lang === 'fa' ? 'صدای زنده کافه روشن شد' : 'Live café ambience on');
    } catch {
      showToast(lang === 'fa' ? 'پخش صدا در مرورگر مسدود است' : 'Audio blocked by browser');
    }
  }, [soundscapeOn, lang, showToast]);

  useEffect(() => {
    return () => {
      if (soundNodesRef.current) {
        soundNodesRef.current.ctx.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    const syncTelegramUser = (): boolean => {
      try {
        const tg = (
          window as unknown as {
            Telegram?: {
              WebApp?: {
                ready: () => void;
                expand: () => void;
                initDataUnsafe?: { user?: { id: number; username?: string; first_name?: string } };
              };
            };
          }
        ).Telegram?.WebApp;

        if (tg?.initDataUnsafe?.user) {
          tg.ready();
          tg.expand();
          const u = tg.initDataUnsafe.user;
          setTgUser({
            id: u.id,
            username: u.username,
            firstName: u.first_name || 'Guest',
            isSimulated: false,
          });
          return true;
        }
      } catch {
        // Fallback
      }
      return false;
    };

    if (syncTelegramUser()) return;

    if (simulatedTg) {
      setTgUser({
        id: 774209,
        username: 'parisa_k',
        firstName: 'پریسا',
        isSimulated: true,
      });
    } else {
      setTgUser(null);
    }

    const timer = window.setTimeout(syncTelegramUser, 1200);
    return () => window.clearTimeout(timer);
  }, [simulatedTg]);

  const tonUnsubscribeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      tonUnsubscribeRef.current?.();
    };
  }, []);

  useEffect(() => {
    try {
      const payload: StoredState = {
        lang,
        theme,
        hintsEnabled,
        tokens,
        ledger: ledger.slice(0, 20),
        stamps,
        communityGifts,
        reservations,
        arcadeBest,
        demoWalletAddress:
          tonWallet.connected && tonWallet.walletName === 'TON Space (Demo)' ? tonWallet.address : null,
        simulatedTg,
        activeTable,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore
    }
  }, [
    lang,
    theme,
    hintsEnabled,
    tokens,
    ledger,
    stamps,
    communityGifts,
    reservations,
    arcadeBest,
    tonWallet,
    simulatedTg,
    activeTable,
  ]);

  useEffect(() => {
    if (tonWallet.connected && pendingReward) {
      const { amount, reason } = pendingReward;
      setPendingReward(null);
      setTokens((prev) => prev + amount);
      setLedger((prev) => [
        {
          id: `tx-${Date.now()}`,
          label: reason,
          amount,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        ...prev,
      ]);
      showToast(`+${amount} $CRUMB · ${reason}`);
    }
  }, [tonWallet.connected, pendingReward, showToast]);

  const toggleLang = useCallback(() => {
    haptic('light');
    setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));
  }, [haptic]);

  const toggleTheme = useCallback(() => {
    haptic('medium');
    setTheme((prev) => (prev === 'morning' ? 'golden' : 'morning'));
  }, [haptic]);

  const toggleHintsEnabled = useCallback(() => {
    setHintsEnabled((prev) => {
      const next = !prev;
      showToast(
        next
          ? lang === 'fa'
            ? 'نکات راهنمای نسخه دمو روشن شد'
            : 'Demo idea notes enabled'
          : lang === 'fa'
          ? 'نکات راهنما مخفی شد'
          : 'Demo notes hidden'
      );
      return next;
    });
  }, [lang, showToast]);

  const openHint = useCallback((id: OwnerHintId) => setActiveHintId(id), []);
  const closeHint = useCallback(() => setActiveHintId(null), []);

  const toggleSimulatedTelegram = useCallback(() => {
    haptic('light');
    setSimulatedTg((prev) => {
      const next = !prev;
      showToast(
        next
          ? lang === 'fa'
            ? 'حالت تست تلگرام فعال شد: @parisa_k'
            : 'Telegram preview active: @parisa_k'
          : lang === 'fa'
          ? 'خروج از پیش‌نمایش تلگرام'
          : 'Exited Telegram preview'
      );
      return next;
    });
  }, [haptic, lang, showToast]);

  const openTonConnect = useCallback(async () => {
    haptic('medium');
    try {
      if (!tonConnectRef.current) {
        const { TonConnectUI: TonConnectCtor } = await import('@tonconnect/ui');
        const instance = new TonConnectCtor({
          manifestUrl: new URL('./tonconnect-manifest.json', window.location.href).href,
        });
        tonConnectRef.current = instance;
        tonUnsubscribeRef.current = instance.onStatusChange((wallet) => {
          if (wallet?.account?.address) {
            const addr = wallet.account.address;
            setTonWallet({
              connected: true,
              address: addr,
              shortAddress: shortenAddress(addr),
              walletName: wallet.device?.appName || 'TON Wallet',
            });
          }
        });
      }
      await tonConnectRef.current.openModal();
      return;
    } catch {
      // Fallback below
    }
    showToast(
      lang === 'fa'
        ? 'در صورت نصب نبودن Tonkeeper، از دکمه اتصال آزمایشی استفاده کنید'
        : 'Use Demo TON Wallet if Tonkeeper is unavailable here'
    );
  }, [haptic, lang, showToast]);

  const linkDemoTonWallet = useCallback(() => {
    haptic('heavy');
    const demoAddr = 'UQD8xLevain94fK7mQ2vR8nLp0W3zA';
    setTonWallet({
      connected: true,
      address: demoAddr,
      shortAddress: shortenAddress(demoAddr),
      walletName: 'TON Space (Demo)',
    });
    showToast(lang === 'fa' ? 'کیف‌پول TON متصل شد' : 'TON Wallet connected');
  }, [haptic, lang, showToast]);

  const disconnectTonWallet = useCallback(async () => {
    haptic('light');
    try {
      if (tonConnectRef.current?.connected) {
        await tonConnectRef.current.disconnect();
      }
    } catch {
      // Ignore
    }
    setTonWallet({ connected: false, address: null, shortAddress: null, walletName: null });
    showToast(lang === 'fa' ? 'کیف‌پول TON قطع شد' : 'TON Wallet disconnected');
  }, [haptic, lang, showToast]);

  const awardTokens = useCallback(
    (amount: number, reason: string): boolean => {
      if (!tonWallet.connected) {
        setPendingReward({ amount, reason });
        setTonModalOpen(true);
        showToast(
          lang === 'fa'
            ? `برای دریافت +${amount} $CRUMB کیف‌پول TON را وصل کنید`
            : `Connect TON Wallet to claim +${amount} $CRUMB`
        );
        return false;
      }
      haptic('medium');
      setTokens((prev) => prev + amount);
      setLedger((prev) => [
        {
          id: `tx-${Date.now()}`,
          label: reason,
          amount,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        ...prev,
      ]);
      showToast(`+${amount} $CRUMB · ${reason}`);
      return true;
    },
    [tonWallet.connected, haptic, lang, showToast]
  );

  const redeemTokens = useCallback(
    (cost: number, reason: string): boolean => {
      if (!tonWallet.connected) {
        setTonModalOpen(true);
        showToast(
          lang === 'fa'
            ? 'برای استفاده از توکن‌ها کیف‌پول TON را وصل کنید'
            : 'Connect TON Wallet to spend $CRUMB tokens'
        );
        return false;
      }
      if (tokens < cost) {
        showToast(
          lang === 'fa'
            ? `${cost - tokens} توکن $CRUMB دیگر نیاز دارید`
            : `Need ${cost - tokens} more $CRUMB`
        );
        return false;
      }
      haptic('heavy');
      setTokens((prev) => prev - cost);
      setLedger((prev) => [
        {
          id: `tx-${Date.now()}`,
          label: reason,
          amount: -cost,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        ...prev,
      ]);
      showToast(`-${cost} $CRUMB · ${reason}`);
      return true;
    },
    [tonWallet.connected, tokens, haptic, lang, showToast]
  );

  const addToCart = useCallback(
    (item: MenuItem, opts?: { qty?: number; milkOption?: string; extraShot?: boolean }) => {
      haptic('light');
      const qty = opts?.qty ?? 1;
      const lineId = `${item.id}::${opts?.milkOption || 'std'}::${opts?.extraShot ? 'shot' : 'reg'}`;
      setCart((prev) => {
        const existing = prev.find((c) => c.id === lineId);
        if (existing) {
          return prev.map((c) => (c.id === lineId ? { ...c, quantity: c.quantity + qty } : c));
        }
        return [
          ...prev,
          {
            id: lineId,
            item,
            quantity: qty,
            milkOption: opts?.milkOption,
            extraShot: opts?.extraShot,
          },
        ];
      });
      showToast(
        lang === 'fa' ? `${item.name.fa} به سبد اضافه شد` : `Added ${item.name.en}`
      );
    },
    [haptic, lang, showToast]
  );

  const updateCartQty = useCallback((cartLineId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === cartLineId ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotalToman = cart.reduce(
    (sum, c) => sum + (c.item.priceToman + (c.extraShot ? 35000 : 0)) * c.quantity,
    0
  );
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  const unlockStampByQr = useCallback(
    (qrCode: string): PassportStamp | null => {
      const normalized = qrCode.trim().toUpperCase();
      const target = stamps.find((s) => s.qrCode === normalized);
      if (!target) return null;
      if (!target.unlocked) {
        setStamps((prev) => prev.map((s) => (s.id === target.id ? { ...s, unlocked: true } : s)));
      }
      return { ...target, unlocked: true };
    },
    [stamps]
  );

  const sendCommunityGift = useCallback(
    (toHandle: string, itemName: string, note: string): boolean => {
      const target = toHandle.trim() || (lang === 'fa' ? 'دیوار مهربانی' : 'Community Board');
      if (
        !redeemTokens(
          35,
          lang === 'fa' ? `هدیه به ${target}` : `Gift to ${target}`
        )
      ) {
        return false;
      }
      const fromHandle = tgUser?.username
        ? `@${tgUser.username}`
        : tgUser?.firstName || (lang === 'fa' ? 'مهمان کافه' : 'Guest');
      setCommunityGifts((prev) => [
        {
          id: `gift-${Date.now()}`,
          fromHandle,
          toHandle: target,
          itemName,
          note:
            note.trim() ||
            (lang === 'fa' ? 'نوش جان از آتلیه لِوَن!' : 'Warm wishes from Atelier Levain!'),
          claimed: false,
        },
        ...prev,
      ]);
      return true;
    },
    [redeemTokens, tgUser, lang]
  );

  const claimCommunityGift = useCallback(
    (giftId: string) => {
      haptic('medium');
      setCommunityGifts((prev) => prev.map((g) => (g.id === giftId ? { ...g, claimed: true } : g)));
      const gift = communityGifts.find((g) => g.id === giftId);
      if (gift) {
        const matched = MENU_ITEMS[2];
        if (matched) {
          showToast(
            lang === 'fa'
              ? `هدیه «${gift.itemName}» از ${gift.fromHandle} ثبت شد · به باریستا نشان دهید`
              : `Claimed ${gift.itemName} from ${gift.fromHandle}`
          );
        }
      }
    },
    [communityGifts, haptic, lang, showToast]
  );

  const addReservation = useCallback(
    (record: Omit<ReservationRecord, 'id' | 'createdAt'>) => {
      haptic('heavy');
      const entry: ReservationRecord = {
        ...record,
        id: `LEV-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setReservations((prev) => [entry, ...prev]);
      awardTokens(
        15,
        lang === 'fa' ? `رزرو میز (${record.zoneName})` : `Table reserved (${record.zoneName})`
      );
    },
    [haptic, awardTokens, lang]
  );

  const updateArcadeBest = useCallback((game: 'ovenRush' | 'baristaPour', score: number) => {
    setArcadeBest((prev) => ({
      ...prev,
      [game]: Math.max(prev[game], score),
    }));
  }, []);

  return (
    <CafeContext.Provider
      value={{
        lang,
        toggleLang,
        theme,
        toggleTheme,
        activeView,
        setActiveView,
        hintsEnabled,
        toggleHintsEnabled,
        activeHintId,
        openHint,
        closeHint,
        motionTargetRef,
        gyroActive,
        requestGyroPermission,
        soundscapeOn,
        toggleSoundscape,
        tgUser,
        toggleSimulatedTelegram,
        haptic,
        tonWallet,
        openTonConnect,
        linkDemoTonWallet,
        disconnectTonWallet,
        tokens,
        ledger,
        awardTokens,
        redeemTokens,
        pendingReward,
        cart,
        addToCart,
        updateCartQty,
        clearCart,
        cartTotalToman,
        cartCount,
        activeTable,
        setActiveTable,
        stamps,
        unlockStampByQr,
        communityGifts,
        sendCommunityGift,
        claimCommunityGift,
        reservations,
        addReservation,
        arcadeBest,
        updateArcadeBest,
        cartOpen,
        setCartOpen,
        qrOpen,
        setQrOpen,
        tonModalOpen,
        setTonModalOpen,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </CafeContext.Provider>
  );
};

export function useCafe(): CafeContextValue {
  const ctx = useContext(CafeContext);
  if (!ctx) throw new Error('useCafe must be used inside CafeProvider');
  return ctx;
}
