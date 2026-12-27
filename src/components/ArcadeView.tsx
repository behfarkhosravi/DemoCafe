import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Croissant,
  RotateCcw,
  Sparkles,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { OwnerHintButton } from './OwnerHint';

type ArcadeTab = 'oven-rush' | 'barista-pour' | 'fal-ghahve';
type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

interface FallingItem {
  x: number;
  y: number;
  speed: number;
  kind: 'croissant' | 'espresso' | 'saffron' | 'burnt';
  points: number;
  label: string;
}

interface FloatingPopup {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface FalResult {
  symbol: string;
  reading: string;
  advice: string;
  luckyTime: string;
}

function playTone(freq: number, duration = 0.08, type: OscillatorType = 'sine', muted = false) {
  if (muted) return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
    window.setTimeout(() => ctx.close().catch(() => {}), 220);
  } catch {
    // Ignore audio context restriction
  }
}

export const ArcadeView: React.FC = () => {
  const {
    lang,
    arcadeBest,
    updateArcadeBest,
    awardTokens,
    redeemTokens,
    tonWallet,
    setTonModalOpen,
    haptic,
    showToast,
  } = useCafe();

  const [activeTab, setActiveTab] = useState<ArcadeTab>('oven-rush');
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [muted, setMuted] = useState(false);

  // ==========================================
  // GAME 1: OVEN RUSH STATE & REFS
  // ==========================================
  const [rushScore, setRushScore] = useState(0);
  const [rushTime, setRushTime] = useState(25);
  const rushCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const basketXRef = useRef<number>(180);
  const rushScoreRef = useRef<number>(0);

  // ==========================================
  // GAME 2: BARISTA POUR STATE & REFS (Stale-closure free)
  // ==========================================
  const [pourCupIndex, setPourCupIndex] = useState(1);
  const [pourScore, setPourScore] = useState(0);
  const [pourLevel, setPourLevel] = useState(0);
  const [isPouringUi, setIsPouringUi] = useState(false);
  const [targetRange, setTargetRange] = useState<[number, number]>([66, 80]);
  const [lastPourVerdict, setLastPourVerdict] = useState<string>('');

  const pouringRef = useRef<boolean>(false);
  const pourLockedRef = useRef<boolean>(false);
  const pourLevelRef = useRef<number>(0);
  const pourScoreRef = useRef<number>(0);
  const cupIndexRef = useRef<number>(1);
  const targetRangeRef = useRef<[number, number]>([66, 80]);
  const pourRafRef = useRef<number>(0);

  // ==========================================
  // TAB 3: AI FĀL-E GHAHVEH STATE
  // ==========================================
  const [cupPreviewUrl, setCupPreviewUrl] = useState<string | null>(null);
  const [cupMimeType, setCupMimeType] = useState<string>('image/jpeg');
  const [falQuestion, setFalQuestion] = useState('');
  const [falLoading, setFalLoading] = useState(false);
  const [falError, setFalError] = useState<string | null>(null);
  const [falResult, setFalResult] = useState<FalResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const settleGameReward = useCallback(
    (game: 'ovenRush' | 'baristaPour', finalScore: number) => {
      updateArcadeBest(game, finalScore);
      const earned = Math.max(0, Math.floor(finalScore / 15) * 5);
      if (earned > 0) {
        awardTokens(
          earned,
          game === 'ovenRush'
            ? lang === 'fa'
              ? `امتیاز شکار کروسان (${finalScore})`
              : `Oven Rush (${finalScore} pts)`
            : lang === 'fa'
            ? `امتیاز لاته آرت (${finalScore})`
            : `Barista Pour (${finalScore} pts)`
        );
      }
    },
    [updateArcadeBest, awardTokens, lang]
  );

  // ==========================================
  // GAME 1 LOOP (DELTA-TIME NORMALIZED)
  // ==========================================
  useEffect(() => {
    if (activeTab !== 'oven-rush' || phase !== 'PLAYING') return;
    const canvas = rushCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parentWidth = canvas.parentElement?.clientWidth || 360;
      canvas.width = Math.max(280, parentWidth);
      canvas.height = 360;
      basketXRef.current = canvas.width / 2;
    };
    resize();
    window.addEventListener('resize', resize);

    let active = true;
    let rafId = 0;
    let lastTime = performance.now();
    let spawnAccumulator = 0;

    const falling: FallingItem[] = [];
    const popups: FloatingPopup[] = [];
    rushScoreRef.current = 0;
    setRushScore(0);
    setRushTime(25);

    const timerId = window.setInterval(() => {
      setRushTime((prev) => {
        if (prev <= 1) {
          active = false;
          window.clearInterval(timerId);
          setPhase('GAME_OVER');
          settleGameReward('ovenRush', rushScoreRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') basketXRef.current -= 34;
      if (e.key === 'ArrowRight') basketXRef.current += 34;
    };
    window.addEventListener('keydown', handleKey);

    const drawItem = (it: FallingItem) => {
      ctx.save();
      ctx.translate(it.x, it.y);
      if (it.kind === 'croissant') {
        ctx.fillStyle = '#d98a42';
        ctx.beginPath();
        ctx.ellipse(0, 0, 18, 10, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#7a3f15';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (it.kind === 'espresso') {
        ctx.fillStyle = '#f5efe6';
        ctx.fillRect(-10, -10, 20, 18);
        ctx.fillStyle = '#4e2e1e';
        ctx.fillRect(-8, -10, 16, 5);
        ctx.strokeStyle = '#201713';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-10, -10, 20, 18);
      } else if (it.kind === 'saffron') {
        ctx.fillStyle = '#e5a93b';
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4d7c0f';
        ctx.beginPath();
        ctx.arc(0, -2, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#2b2421';
        ctx.beginPath();
        ctx.arc(0, 0, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-5, -5);
        ctx.lineTo(5, 5);
        ctx.moveTo(5, -5);
        ctx.lineTo(-5, 5);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawTray = (x: number, y: number) => {
      ctx.fillStyle = '#b85d2e';
      ctx.beginPath();
      ctx.rect(x - 46, y, 92, 16);
      ctx.fill();
      ctx.fillStyle = '#e7a963';
      ctx.fillRect(x - 42, y + 2, 84, 3);
    };

    const loop = (now: number) => {
      if (!active) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      spawnAccumulator += dt;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (spawnAccumulator >= 0.42) {
        spawnAccumulator = 0;
        const roll = Math.random();
        const item: FallingItem =
          roll < 0.22
            ? { x: 0, y: -18, speed: 195 + Math.random() * 110, kind: 'burnt', points: -20, label: '-20' }
            : roll < 0.38
            ? { x: 0, y: -18, speed: 220 + Math.random() * 100, kind: 'saffron', points: 25, label: '+25' }
            : roll < 0.66
            ? { x: 0, y: -18, speed: 175 + Math.random() * 95, kind: 'espresso', points: 15, label: '+15' }
            : { x: 0, y: -18, speed: 155 + Math.random() * 90, kind: 'croissant', points: 10, label: '+10' };
        item.x = Math.random() * (canvas.width - 64) + 32;
        falling.push(item);
      }

      basketXRef.current = Math.max(48, Math.min(canvas.width - 48, basketXRef.current));
      drawTray(basketXRef.current, canvas.height - 34);

      for (let i = falling.length - 1; i >= 0; i--) {
        const it = falling[i];
        it.y += it.speed * dt;
        drawItem(it);

        if (
          it.y >= canvas.height - 46 &&
          it.y <= canvas.height - 10 &&
          Math.abs(it.x - basketXRef.current) <= 52
        ) {
          rushScoreRef.current = Math.max(0, rushScoreRef.current + it.points);
          setRushScore(rushScoreRef.current);
          popups.push({
            x: it.x,
            y: canvas.height - 52,
            text: it.label,
            color: it.points > 0 ? '#b85d2e' : '#ef4444',
            life: 1,
          });
          if (it.points > 0) {
            playTone(540 + it.points * 8, 0.08, 'triangle', muted);
            haptic('light');
          } else {
            playTone(150, 0.14, 'sawtooth', muted);
            haptic('heavy');
          }
          falling.splice(i, 1);
          continue;
        }
        if (it.y > canvas.height + 24) {
          falling.splice(i, 1);
        }
      }

      // Draw floating score popups
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      for (let i = popups.length - 1; i >= 0; i--) {
        const p = popups[i];
        p.y -= 42 * dt;
        p.life -= dt * 1.5;
        if (p.life <= 0) {
          popups.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      window.clearInterval(timerId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeTab, phase, muted, haptic, settleGameReward]);

  const moveTrayToPointer = (clientX: number) => {
    const canvas = rushCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    basketXRef.current = clientX - rect.left;
  };

  // ==========================================
  // GAME 2: BARISTA POUR (REF-SYNCED LOGIC)
  // ==========================================
  const startBaristaPourGame = () => {
    cupIndexRef.current = 1;
    pourScoreRef.current = 0;
    pourLevelRef.current = 0;
    pouringRef.current = false;
    pourLockedRef.current = false;
    const initRange: [number, number] = [66, 80];
    targetRangeRef.current = initRange;

    setPourCupIndex(1);
    setPourScore(0);
    setPourLevel(0);
    setIsPouringUi(false);
    setTargetRange(initRange);
    setLastPourVerdict(
      lang === 'fa'
        ? 'دکمهٔ ریختن شیر را نگه دارید و داخل نوار طلایی رها کنید'
        : 'Hold the Pour button and release inside the golden band'
    );
    setPhase('PLAYING');
  };

  const finishPourCup = useCallback(() => {
    if (pourLockedRef.current) return;
    pourLockedRef.current = true;
    pouringRef.current = false;
    setIsPouringUi(false);
    cancelAnimationFrame(pourRafRef.current);

    const level = pourLevelRef.current;
    const [minT, maxT] = targetRangeRef.current;
    const mid = (minT + maxT) / 2;

    let cupPoints = 0;
    let verdict = lang === 'fa' ? 'سرریز شد! (۰ امتیاز)' : 'Overflowed the rim! (0 pts)';

    if (level >= minT && level <= maxT) {
      const dist = Math.abs(level - mid);
      if (dist <= 3.5) {
        cupPoints = 35;
        verdict = lang === 'fa' ? 'رزتای بی‌نقص! (+۳۵ امتیاز)' : 'Perfect Rosette! (+35 pts)';
        playTone(740, 0.12, 'sine', muted);
      } else {
        cupPoints = 20;
        verdict = lang === 'fa' ? 'میکروفوم عالی! (+۲۰ امتیاز)' : 'Clean Microfoam! (+20 pts)';
        playTone(580, 0.1, 'triangle', muted);
      }
      haptic('medium');
    } else if (level < minT) {
      cupPoints = 5;
      verdict = lang === 'fa' ? 'کم ریخته شد (+۵ امتیاز)' : 'Under-poured (+5 pts)';
      playTone(300, 0.1, 'sine', muted);
    } else {
      cupPoints = 0;
      playTone(140, 0.16, 'sawtooth', muted);
      haptic('heavy');
    }

    pourScoreRef.current += cupPoints;
    setPourScore(pourScoreRef.current);
    setLastPourVerdict(verdict);

    window.setTimeout(() => {
      if (cupIndexRef.current >= 5) {
        setPhase('GAME_OVER');
        settleGameReward('baristaPour', pourScoreRef.current);
      } else {
        cupIndexRef.current += 1;
        pourLevelRef.current = 0;
        const newMin = 54 + Math.floor(Math.random() * 24);
        const newRange: [number, number] = [newMin, newMin + 13];
        targetRangeRef.current = newRange;
        pourLockedRef.current = false;

        setPourCupIndex(cupIndexRef.current);
        setPourLevel(0);
        setTargetRange(newRange);
      }
    }, 680);
  }, [lang, muted, haptic, settleGameReward]);

  const beginPour = useCallback(() => {
    if (
      activeTab !== 'barista-pour' ||
      phase !== 'PLAYING' ||
      pouringRef.current ||
      pourLockedRef.current
    ) {
      return;
    }
    pouringRef.current = true;
    setIsPouringUi(true);
    let lastT = performance.now();

    const step = (now: number) => {
      if (!pouringRef.current) return;
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      pourLevelRef.current = Math.min(100, pourLevelRef.current + dt * 58);
      setPourLevel(pourLevelRef.current);
      if (pourLevelRef.current >= 100) {
        finishPourCup();
        return;
      }
      pourRafRef.current = requestAnimationFrame(step);
    };
    pourRafRef.current = requestAnimationFrame(step);
  }, [activeTab, phase, finishPourCup]);

  const releasePour = useCallback(() => {
    if (!pouringRef.current || pourLockedRef.current) return;
    finishPourCup();
  }, [finishPourCup]);

  useEffect(() => {
    if (activeTab !== 'barista-pour' || phase !== 'PLAYING') return;
    const down = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        beginPour();
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        releasePour();
      }
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      cancelAnimationFrame(pourRafRef.current);
    };
  }, [activeTab, phase, beginPour, releasePour]);

  // ==========================================
  // TAB 3: AI FĀL-E GHAHVEH HANDLERS
  // ==========================================
  const handleCupFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCupPreviewUrl(reader.result);
        setCupMimeType(file.type || 'image/jpeg');
        setFalResult(null);
        setFalError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const generateSampleCupImage = () => {
    const c = document.createElement('canvas');
    c.width = 480;
    c.height = 480;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#efe7da';
    ctx.fillRect(0, 0, 480, 480);

    // Saucer & Cup Rim
    ctx.fillStyle = '#fffdf9';
    ctx.beginPath();
    ctx.arc(240, 240, 190, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d6c6b2';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Inner cup
    ctx.fillStyle = '#f8f2e8';
    ctx.beginPath();
    ctx.arc(240, 240, 138, 0, Math.PI * 2);
    ctx.fill();

    // Organic coffee grounds swirls (bird & crescent shapes)
    ctx.fillStyle = '#3b2316';
    for (let i = 0; i < 95; i++) {
      const ang = (i / 95) * Math.PI * 4;
      const rad = 24 + (i % 7) * 14 + Math.sin(i * 1.7) * 12;
      const x = 240 + Math.cos(ang) * rad;
      const y = 240 + Math.sin(ang) * rad;
      ctx.globalAlpha = 0.25 + (i % 5) * 0.14;
      ctx.beginPath();
      ctx.arc(x, y, 3 + (i % 6) * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.ellipse(235, 210, 26, 12, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(262, 195, 10, 0, Math.PI * 2);
    ctx.fill();

    setCupPreviewUrl(c.toDataURL('image/png'));
    setCupMimeType('image/png');
    setFalResult(null);
    setFalError(null);
    showToast(
      lang === 'fa'
        ? 'تصویر نمونه فنجان قهوه آماده شد'
        : 'Sample coffee grounds cup ready'
    );
  };

  const handleReadFal = async () => {
    if (!cupPreviewUrl) {
      setFalError(
        lang === 'fa'
          ? 'ابتدا عکس فنجان قهوه خود را بارگذاری یا عکس نمونه را بسازید.'
          : 'Please upload a coffee cup photo or generate a sample cup first.'
      );
      return;
    }

    if (!redeemTokens(25, lang === 'fa' ? 'فال قهوه هوش مصنوعی' : 'AI Fāl-e Ghahveh')) {
      return;
    }

    setFalLoading(true);
    setFalError(null);
    setFalResult(null);

    try {
      const res = await fetch('/api/fal-ghahve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: cupPreviewUrl,
          mimeType: cupMimeType,
          question: falQuestion,
          lang,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.result) {
        throw new Error(data?.error || 'Failed to read coffee cup');
      }
      setFalResult(data.result as FalResult);
      haptic('heavy');
    } catch (err) {
      // Refund 25 tokens cleanly if AI endpoint errors
      awardTokens(25, lang === 'fa' ? 'بازگشت توکن فال قهوه' : 'Fāl-e Ghahveh refund');
      setFalError(
        err instanceof Error
          ? err.message
          : lang === 'fa'
          ? 'امکان تحلیل تصویر در این لحظه وجود نداشت.'
          : 'Could not analyze the cup right now.'
      );
    } finally {
      setFalLoading(false);
    }
  };

  const switchTab = (tab: ArcadeTab) => {
    pouringRef.current = false;
    cancelAnimationFrame(pourRafRef.current);
    setActiveTab(tab);
    setPhase('TITLE_MENU');
  };

  const activeScore = activeTab === 'oven-rush' ? rushScore : pourScore;
  const activeBest = activeTab === 'oven-rush' ? arcadeBest.ovenRush : arcadeBest.baristaPour;
  const earnedEstimate = Math.floor(activeScore / 15) * 5;

  return (
    <div className="animate-view-enter space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs text-[var(--accent)]">
              {lang === 'fa' ? 'آرکید زمان انتظار' : 'Wait-Time Arcade'}
            </p>
            <OwnerHintButton hintId="arcade-games" />
          </div>
          <h1 className="font-serif mt-1 text-3xl font-bold text-[var(--ink)] sm:text-4xl">
            {lang === 'fa' ? 'بازی کن و توکن $CRUMB بگیر' : 'Play Mini-Games & Earn $CRUMB'}
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-[var(--ink-muted)]">
            {lang === 'fa'
              ? 'تا آماده شدن سفارش، یکی از سرگرمی‌های کافه را انتخاب کنید و امتیاز خود را به توکن $CRUMB تبدیل کنید.'
              : 'Pick a wait-time activity below while your order prepares and turn scores into $CRUMB tokens.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink)]"
        >
          {muted ? (
            <VolumeX className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Volume2 className="h-4 w-4" strokeWidth={1.5} />
          )}
          <span>{muted ? (lang === 'fa' ? 'بی‌صدا' : 'Muted') : lang === 'fa' ? 'صدا روشن' : 'Sound On'}</span>
        </button>
      </div>

      {/* 3-Tab Switcher */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => switchTab('oven-rush')}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'oven-rush'
              ? 'bg-[var(--ink)] text-[var(--canvas)]'
              : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <Croissant className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>{lang === 'fa' ? 'شکار کروسان' : 'Oven Rush'}</span>
        </button>

        <button
          type="button"
          onClick={() => switchTab('barista-pour')}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'barista-pour'
              ? 'bg-[var(--ink)] text-[var(--canvas)]'
              : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <Coffee className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>{lang === 'fa' ? 'ریختن لاته دقیق' : 'Barista Pour'}</span>
        </button>

        <button
          type="button"
          onClick={() => switchTab('fal-ghahve')}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'fal-ghahve'
              ? 'bg-[var(--accent)] text-white'
              : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          <Sparkles className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>{lang === 'fa' ? 'فال قهوه هوشمند (۲۵ توکن)' : 'Fāl-e Ghahveh (25 $CRUMB)'}</span>
        </button>
      </div>

      {/* GAME ARENAS (OVEN RUSH & BARISTA POUR) */}
      {activeTab !== 'fal-ghahve' && (
        <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)]">
          <div className="font-mono flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--canvas)] px-5 py-3 text-xs tabular-nums">
            <span>
              {lang === 'fa' ? 'امتیاز' : 'SCORE'}:{' '}
              <strong className="text-[var(--ink)]">{activeScore}</strong>
            </span>
            {activeTab === 'oven-rush' ? (
              <span>
                {lang === 'fa' ? 'زمان' : 'TIME'}:{' '}
                <strong className="text-[var(--accent)]">{rushTime}s</strong>
              </span>
            ) : (
              <span>
                {lang === 'fa' ? 'فنجان' : 'CUP'}:{' '}
                <strong className="text-[var(--accent)]">{pourCupIndex}/5</strong>
              </span>
            )}
            <span>
              {lang === 'fa' ? 'رکورد' : 'BEST'}:{' '}
              <strong className="text-[var(--ink)]">{activeBest}</strong>
            </span>
          </div>

          {phase === 'TITLE_MENU' && (
            <div className="flex min-h-[360px] flex-col items-center justify-center p-8 text-center">
              <h2 className="font-serif text-3xl font-bold text-[var(--ink)]">
                {activeTab === 'oven-rush'
                  ? lang === 'fa'
                    ? 'شکار کروسان داغ'
                    : 'Oven Rush: Pastry Catcher'
                  : lang === 'fa'
                  ? 'چالش لاته آرت باریستا'
                  : 'Barista Pour: Precision Latte'}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
                {activeTab === 'oven-rush'
                  ? lang === 'fa'
                    ? 'سینی چوبی را با انگشت، موس یا دکمه‌های چپ و راست حرکت دهید. کروسان (+۱۰)، اسپرسو (+۱۵) و بریوش (+۲۵) را بگیرید و از نان سوخته (-۲۰) دوری کنید.'
                    : 'Slide the oak tray with touch, mouse, or arrow keys. Catch croissants (+10), espresso (+15), saffron (+25) and avoid burnt loaves (-20).'
                  : lang === 'fa'
                  ? 'دکمه ریختن شیر را نگه دارید تا فنجان پر شود و دقیقاً داخل نوار طلایی رها کنید تا ۳۵ امتیاز رزتای کامل بگیرید.'
                  : 'Hold Pour to steam milk into 5 cups and release inside the golden target band for +35 pts.'}
              </p>
              <button
                type="button"
                onClick={() =>
                  activeTab === 'oven-rush' ? setPhase('PLAYING') : startBaristaPourGame()
                }
                className="mt-6 min-h-[46px] rounded-xl bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
              >
                {lang === 'fa' ? 'شروع بازی' : 'Start Game'}
              </button>
            </div>
          )}

          {phase === 'PLAYING' && activeTab === 'oven-rush' && (
            <div className="bg-gradient-to-b from-[var(--canvas)] to-[var(--surface-muted)]">
              <canvas
                ref={rushCanvasRef}
                onPointerDown={(e) => moveTrayToPointer(e.clientX)}
                onPointerMove={(e) => moveTrayToPointer(e.clientX)}
                className="block h-[360px] w-full touch-none cursor-grab"
              />
              <div className="flex items-center justify-center gap-4 border-t border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2.5 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    basketXRef.current -= 46;
                  }}
                  aria-label="Move tray left"
                  className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    basketXRef.current += 46;
                  }}
                  aria-label="Move tray right"
                  className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          {phase === 'PLAYING' && activeTab === 'barista-pour' && (
            <div className="flex min-h-[360px] flex-col items-center justify-center gap-5 p-6">
              <p className="text-sm font-semibold text-[var(--ink)]">{lastPourVerdict}</p>

              {/* Animated Pitcher Stream + Ceramic Cup */}
              <div className="relative flex flex-col items-center">
                {isPouringUi && (
                  <div
                    className="mb-0.5 h-8 w-1.5 animate-pulse rounded-full bg-[#f5e7d3]"
                    aria-hidden="true"
                  />
                )}
                <div className="relative h-52 w-44 overflow-hidden rounded-b-[48px] rounded-t-xl border-2 border-[var(--ink)] bg-[var(--canvas)]">
                  <div
                    className="absolute right-0 left-0 border-y border-dashed border-[var(--accent)] bg-[var(--accent-soft)]"
                    style={{
                      bottom: `${targetRange[0]}%`,
                      height: `${targetRange[1] - targetRange[0]}%`,
                    }}
                  >
                    <span className="font-mono absolute end-2 top-0.5 text-[10px] font-semibold text-[var(--accent)]">
                      {lang === 'fa' ? 'هدف' : 'TARGET'}
                    </span>
                  </div>

                  <div
                    className="absolute right-0 bottom-0 left-0"
                    style={{
                      height: `${pourLevel}%`,
                      background:
                        'linear-gradient(180deg, #f3e3cc 0%, #c6834b 35%, #5c331c 100%)',
                    }}
                  />
                </div>
              </div>

              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  beginPour();
                }}
                onPointerUp={(e) => {
                  e.preventDefault();
                  releasePour();
                }}
                onPointerCancel={releasePour}
                className="min-h-[52px] w-64 select-none touch-none rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white active:scale-[0.98]"
              >
                {lang === 'fa' ? 'نگه دارید تا بریزد (یا Space)' : 'Hold to Pour (or Spacebar)'}
              </button>
            </div>
          )}

          {phase === 'GAME_OVER' && (
            <div className="flex min-h-[360px] flex-col items-center justify-center p-8 text-center">
              <p className="font-mono text-xs text-[var(--accent)]">
                {lang === 'fa' ? 'پایان دست' : 'Round Complete'}
              </p>
              <h2 className="font-serif mt-1 text-4xl font-bold tabular-nums text-[var(--ink)]">
                {activeScore} {lang === 'fa' ? 'امتیاز' : 'Points'}
              </h2>
              <p className="mt-2 max-w-sm text-sm text-[var(--ink-muted)]">
                {earnedEstimate > 0
                  ? tonWallet.connected
                    ? lang === 'fa'
                      ? `+${earnedEstimate} $CRUMB به کیف‌پول TON شما واریز شد.`
                      : `+${earnedEstimate} $CRUMB deposited to your TON Wallet.`
                    : lang === 'fa'
                    ? `شما +${earnedEstimate} $CRUMB برنده شدید! برای دریافت کیف‌پول TON را وصل کنید.`
                    : `You earned +${earnedEstimate} $CRUMB! Connect your TON Wallet to claim.`
                  : lang === 'fa'
                  ? 'حداقل ۱۵ امتیاز بگیرید تا توکن $CRUMB برنده شوید.'
                  : 'Score at least 15 points to earn $CRUMB tokens.'}
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {!tonWallet.connected && earnedEstimate > 0 && (
                  <button
                    type="button"
                    onClick={() => setTonModalOpen(true)}
                    className="min-h-[44px] rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    {lang === 'fa' ? 'اتصال TON برای دریافت' : 'Connect TON to Claim'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    activeTab === 'oven-rush' ? setPhase('PLAYING') : startBaristaPourGame()
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--ink)] px-6 py-2.5 text-sm font-semibold text-[var(--canvas)]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'fa' ? 'بازی دوباره' : 'Play Again'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: AI FĀL-E GHAHVEH */}
      {activeTab === 'fal-ghahve' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 lg:col-span-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[var(--accent)]">
                  {lang === 'fa' ? 'پرداخت با ۲۵ $CRUMB · مدل هوش مصنوعی' : '25 $CRUMB · AI Vision Reading'}
                </p>
                <h2 className="font-serif mt-1 text-2xl font-bold text-[var(--ink)]">
                  {lang === 'fa' ? 'فال قهوه با تصویر فنجان شما' : 'AI Fāl-e Ghahveh'}
                </h2>
              </div>
              <OwnerHintButton hintId="fal-ghahve" />
            </div>

            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              {lang === 'fa'
                ? 'از ته فنجان قهوه ترک خود عکس بگیرید یا تصویر نمونه را بسازید. هوش مصنوعی شکل‌های تفاله قهوه را تحلیل کرده و فال اختصاصی شما را می‌خواند.'
                : 'Snap or upload a photo of your finished coffee cup (or generate a sample cup). The AI model reads the grounds and returns a poetic reading for 25 $CRUMB.'}
            </p>

            {/* Upload / Camera / Sample Controls */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleCupFile(file);
              }}
              className="hidden"
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <Camera className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{lang === 'fa' ? 'عکس با دوربین / آپلود' : 'Camera / Upload Photo'}</span>
              </button>

              <button
                type="button"
                onClick={generateSampleCupImage}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <Upload className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{lang === 'fa' ? 'ساخت فنجان نمونه برای تست' : 'Generate Sample Cup'}</span>
              </button>
            </div>

            {cupPreviewUrl && (
              <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-3">
                <img
                  src={cupPreviewUrl}
                  alt={lang === 'fa' ? 'تصویر فنجان قهوه' : 'Coffee cup grounds preview'}
                  className="mx-auto max-h-56 rounded-lg object-contain"
                />
              </div>
            )}

            <div>
              <label htmlFor="fal-question" className="block text-xs font-semibold text-[var(--ink)]">
                {lang === 'fa' ? 'نیت یا پرسش شما (اختیاری)' : 'Your Intention or Question (Optional)'}
              </label>
              <input
                id="fal-question"
                type="text"
                value={falQuestion}
                onChange={(e) => setFalQuestion(e.target.value)}
                placeholder={
                  lang === 'fa'
                    ? 'مثلاً: درباره پروژهٔ جدیدم چه نشانه‌ای در فنجان هست؟'
                    : 'e.g., What sign appears for my upcoming project?'
                }
                className="mt-2 min-h-[44px] w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
              />
            </div>

            <button
              type="button"
              disabled={falLoading}
              onClick={handleReadFal}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>
                {falLoading
                  ? lang === 'fa'
                    ? 'در حال خواندن نقش‌های فنجان...'
                    : 'Reading coffee grounds…'
                  : lang === 'fa'
                  ? 'خواندن فال قهوه (-۲۵ $CRUMB)'
                  : 'Read My Fāl-e Ghahveh (-25 $CRUMB)'}
              </span>
            </button>
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 lg:col-span-6">
            {falError && (
              <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300">
                {falError}
              </div>
            )}

            {falResult ? (
              <div className="animate-view-enter space-y-5">
                <div className="border-b border-[var(--border-hairline)] pb-4">
                  <p className="font-mono text-xs text-[var(--accent)]">
                    {lang === 'fa' ? 'نماد دیده‌شده در فنجان' : 'Symbol Spotted'}
                  </p>
                  <h3 className="font-serif mt-1 text-3xl font-bold text-[var(--ink)]">
                    {falResult.symbol}
                  </h3>
                </div>

                <p className="text-base leading-relaxed text-[var(--ink)]">{falResult.reading}</p>

                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
                  <p className="text-xs font-bold text-[var(--accent)]">
                    {lang === 'fa' ? 'توصیه امروز:' : 'Today’s Advice:'}
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink)]">{falResult.advice}</p>
                </div>

                <p className="font-mono text-xs text-[var(--ink-muted)]">
                  {lang === 'fa' ? 'زمان خوش‌یمن:' : 'Auspicious Moment:'} {falResult.luckyTime}
                </p>
              </div>
            ) : !falError ? (
              <div className="py-12 text-center">
                <Sparkles className="mx-auto h-8 w-8 text-[var(--accent)]/70" aria-hidden="true" />
                <h3 className="font-serif mt-3 text-2xl font-bold text-[var(--ink)]">
                  {lang === 'fa' ? 'فنجان شما آمادهٔ خوانش است' : 'Ready to Read Your Cup'}
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--ink-muted)]">
                  {lang === 'fa'
                    ? 'پس از پرداخت ۲۵ توکن $CRUMB با کیف‌پول TON، نتیجهٔ فال قهوه اینجا نمایش داده می‌شود.'
                    : 'Upload or generate a cup photo and spend 25 $CRUMB via TON Wallet to reveal your reading.'}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};
