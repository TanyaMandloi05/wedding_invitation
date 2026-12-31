import { useCallback, useEffect, useRef, useState } from 'react';
import {
  RibbonBanner,
  WovenBasket,
} from '../ui/BlessingOrnaments.jsx';

const GAME_DURATION = 10;

function formatTimer(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  return `0:${String(safe).padStart(2, '0')}`;
}

function HourglassIcon({ progress = 0, running = false }) {
  const p = Math.max(0, Math.min(1, progress));
  // Area-matched cone math so at 0:05 visually HALF the sand is on top and HALF on bottom:
  // For a downward cone (neck at y=12, top rim at y=3.6 -> height 8.4):
  //   remaining fraction = (1 - p)  =>  height from neck = 8.4 * sqrt(1 - p)
  const topRemaining = Math.sqrt(1 - p);
  const topHeight = topRemaining * 8.4;
  const topY = 12 - topHeight;

  // Bottom pile rises cleanly from floor (y=20.8) toward neck (y=13.2 -> max 7.6)
  // Using mild ease so the mound is clearly visible right from 0:09!
  const bottomHeight = Math.pow(p, 0.85) * 7.6;
  const bottomFloorY = 20.8;
  const bottomPeakY = bottomFloorY - bottomHeight;
  const pileHalfW = Math.min(5.4, 2.2 + bottomHeight * 0.45);

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 text-[#70564e]"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="hgTopBulb">
          <path d="M6.4 3.4h11.2c0 4-2.5 6.4-5.6 8.3-3.1-1.9-5.6-4.3-5.6-8.3Z" />
        </clipPath>
        <clipPath id="hgBottomBulb">
          <path d="M12 12.3c3.1 1.9 5.6 4.3 5.6 8.3H6.4c0-4 2.5-6.4 5.6-8.3Z" />
        </clipPath>
        <linearGradient id="hgSandGrad" x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8b85c" />
          <stop offset="55%" stopColor="#dfc196" />
          <stop offset="100%" stopColor="#c9a97c" />
        </linearGradient>
      </defs>

      {/* Soft glass tint inside bulbs for strong visual contrast */}
      <path d="M6.4 3.4h11.2c0 4-2.5 6.4-5.6 8.3-3.1-1.9-5.6-4.3-5.6-8.3Z" fill="#fbf0ed" opacity="0.95" />
      <path d="M12 12.3c3.1 1.9 5.6 4.3 5.6 8.3H6.4c0-4 2.5-6.4 5.6-8.3Z" fill="#fbf0ed" opacity="0.95" />

      {/* Top bulb draining golden sand */}
      {topHeight > 0.15 && (
        <g clipPath="url(#hgTopBulb)">
          <rect x="5.5" y={topY} width="13" height={topHeight + 0.8} fill="url(#hgSandGrad)" />
          <ellipse cx="12" cy={topY} rx="5.5" ry="0.9" fill="#fae1a6" opacity="0.9" />
        </g>
      )}

      {/* Bottom bulb filling golden sand mound */}
      {bottomHeight > 0.15 && (
        <g clipPath="url(#hgBottomBulb)">
          <path
            d={`M5.5 ${bottomFloorY + 0.5} L${12 - pileHalfW} ${bottomFloorY - Math.max(0, bottomHeight - 2.1)} Q12 ${bottomPeakY - 0.6} ${12 + pileHalfW} ${bottomFloorY - Math.max(0, bottomHeight - 2.1)} L18.5 ${bottomFloorY + 0.5} Z`}
            fill="url(#hgSandGrad)"
          />
          <rect
            x="5.5"
            y={bottomPeakY + 2.2}
            width="13"
            height={bottomHeight}
            fill="url(#hgSandGrad)"
          />
        </g>
      )}

      {/* Clearly visible animated pouring sand stream & impact flecks */}
      {running && p < 0.995 && (
        <>
          <line
            x1="12"
            y1="11.6"
            x2="12"
            y2={Math.max(12.8, bottomPeakY + 0.4)}
            stroke="#d9bc92"
            strokeWidth="1.9"
            strokeDasharray="2 1.8"
            strokeLinecap="round"
            className="hourglass-sand-stream"
          />
          <circle cx="10.7" cy={Math.max(13.2, bottomPeakY)} r="0.6" fill="#e8b85c" className="hourglass-grain-l" />
          <circle cx="13.3" cy={Math.max(13.2, bottomPeakY)} r="0.6" fill="#dfc196" className="hourglass-grain-r" />
        </>
      )}

      {/* Outer crisp navy hourglass frame & glass sheen */}
      <path
        d="M4.6 2.6h14.8M4.6 21.4h14.8M17.6 2.6v1.2c0 3.7-2.4 6.2-5.6 8.2-3.2-2-5.6-4.5-5.6-8.2V2.6M17.6 21.4v-1.2c0-3.7-2.4-6.2-5.6-8.2-3.2 2-5.6 4.5-5.6 8.2v1.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8.1 5.2c0 2 .9 3.4 2.1 4.5" stroke="#ffffff" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

/**
 * Dreamy sky-staged Catch the Hearts mini-game.
 * Preserves exact timestamp-based countdown, tracked timeout cleanup,
 * and duplicate-catch guards so rounds and heart counts are always accurate.
 */
export function CatchHeartsGame({ totalHearts = 0, onCatchHeart, containerRef }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'done'
  const [roundScore, setRoundScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [sandProgress, setSandProgress] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [caughtFlights, setCaughtFlights] = useState([]);
  const [basketPulse, setBasketPulse] = useState(false);

  const idRef = useRef(0);
  const caughtIdsRef = useRef(new Set());
  const roundEndRef = useRef(0);
  const timeoutsRef = useRef([]);
  const arenaRef = useRef(null);
  const basketRef = useRef(null);

  const clearScheduled = useCallback(() => {
    timeoutsRef.current.forEach((tid) => window.clearTimeout(tid));
    timeoutsRef.current = [];
  }, []);

  useEffect(() => () => clearScheduled(), [clearScheduled]);

  const startGame = useCallback(() => {
    clearScheduled();
    caughtIdsRef.current.clear();
    roundEndRef.current = Date.now() + GAME_DURATION * 1000;
    setRoundScore(0);
    setTimeLeft(GAME_DURATION);
    setSandProgress(0);
    setHearts([]);
    setCaughtFlights([]);
    setBasketPulse(false);
    setStatus('playing');
  }, [clearScheduled]);

  // Smooth 60fps timestamp-locked countdown & hourglass sand progress (zero drift or desync)
  useEffect(() => {
    if (status !== 'playing') return;

    let rafId = 0;
    const tick = () => {
      const remainingMs = roundEndRef.current - Date.now();
      if (remainingMs <= 0) {
        clearScheduled();
        setTimeLeft(0);
        setSandProgress(1);
        setHearts([]);
        setStatus('done');
        return;
      }
      const nextSeconds = Math.ceil(remainingMs / 1000);
      setTimeLeft((prev) => (prev === nextSeconds ? prev : nextSeconds));
      setSandProgress(1 - remainingMs / (GAME_DURATION * 1000));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [status, clearScheduled]);

  // Spawn big exciting waves of 5–7 hearts at once with fast wipe-out pacing
  useEffect(() => {
    if (status !== 'playing') return;

    let cancelled = false;
    let lastPositions = [];

    const pickSpreadSpot = (taken) => {
      let left = 8 + Math.random() * 84;
      let top = 7 + Math.random() * 55;
      for (let attempt = 0; attempt < 8; attempt++) {
        const tooClose = taken.some((p) => Math.hypot(left - p.left, top - p.top) < 12);
        if (!tooClose) break;
        left = 8 + Math.random() * 84;
        top = 7 + Math.random() * 55;
      }
      return { left, top };
    };

    const scheduleNext = () => {
      if (cancelled) return;
      // Fast continuous wave rhythm (420ms–560ms)
      const nextDelay = 420 + Math.random() * 140;
      const tid = window.setTimeout(() => {
        if (cancelled) return;
        // Spawn 5–7 hearts simultaneously per wave
        const burstCount = 5 + Math.floor(Math.random() * 3);
        const batch = [];
        const taken = [...lastPositions.slice(-5)];

        for (let i = 0; i < burstCount; i++) {
          const id = ++idRef.current;
          const isGold = id % 2 === 0;
          const pos = pickSpreadSpot(taken);
          taken.push(pos);
          batch.push({
            id,
            left: pos.left,
            top: pos.top,
            size: isGold ? 28 + Math.random() * 12 : 27 + Math.random() * 14,
            tilt: Math.round((Math.random() - 0.5) * 28),
            floatDelay: `${(Math.random() * 0.8).toFixed(2)}s`,
            floatDuration: `${(1.1 + Math.random() * 0.7).toFixed(2)}s`,
            variant: isGold ? 'gold' : 'navy',
            caught: false,
            // Fast wipe-out (560ms–760ms) so tapping takes quick reflexes!
            lifetime: 560 + Math.random() * 200,
          });
        }

        lastPositions = taken.slice(-7);
        setHearts((prev) => [...prev, ...batch].slice(-18));

        batch.forEach((h) => {
          const removeTid = window.setTimeout(() => {
            setHearts((prev) => prev.filter((item) => item.id !== h.id));
          }, h.lifetime);
          timeoutsRef.current.push(removeTid);
        });

        scheduleNext();
      }, nextDelay);
      timeoutsRef.current.push(tid);
    };

    scheduleNext();

    return () => {
      cancelled = true;
    };
  }, [status]);

  const catchHeart = useCallback(
    (heart, event) => {
      if (status !== 'playing') return;
      if (caughtIdsRef.current.has(heart.id)) return; // Prevent double counting
      caughtIdsRef.current.add(heart.id);

      // Compute exact arc from tapped heart into the woven basket opening
      const arenaEl = arenaRef.current;
      const basketEl = basketRef.current;
      const targetBtn = event?.currentTarget;

      if (arenaEl && basketEl && targetBtn) {
        const arenaRect = arenaEl.getBoundingClientRect();
        const srcRect = targetBtn.getBoundingClientRect();
        const basketRect = basketEl.getBoundingClientRect();

        const startX = srcRect.left + srcRect.width / 2 - arenaRect.left;
        const startY = srcRect.top + srcRect.height / 2 - arenaRect.top;
        const destX = basketRect.left + basketRect.width / 2 - arenaRect.left;
        const destY = basketRect.top + basketRect.height * 0.34 - arenaRect.top;

        const flightId = `fly-${heart.id}`;
        setCaughtFlights((prev) => [
          ...prev,
          {
            id: flightId,
            startX,
            startY,
            dx: `${Math.round(destX - startX)}px`,
            dy: `${Math.round(destY - startY)}px`,
            arc: `${Math.round((destX - startX) * -0.18)}px`,
            size: heart.size,
            variant: heart.variant,
          },
        ]);

        // Pulse basket sharply right as the fast heart lands inside
        const landTid = window.setTimeout(() => {
          setBasketPulse(true);
          const offTid = window.setTimeout(() => setBasketPulse(false), 220);
          timeoutsRef.current.push(offTid);
        }, 190);
        timeoutsRef.current.push(landTid);

        const cleanFlightTid = window.setTimeout(() => {
          setCaughtFlights((prev) => prev.filter((f) => f.id !== flightId));
        }, 300);
        timeoutsRef.current.push(cleanFlightTid);
      } else {
        setBasketPulse(true);
        const pulseTid = window.setTimeout(() => setBasketPulse(false), 220);
        timeoutsRef.current.push(pulseTid);
      }

      setRoundScore((s) => s + 1);
      onCatchHeart?.();
      setHearts((prev) => prev.filter((h) => h.id !== heart.id));
    },
    [status, onCatchHeart]
  );

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-[36rem] pt-5">
      {/* Delicate ribbon banner perched across the top arch */}
      <div className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2">
        <RibbonBanner title="Catch the Hearts" />
      </div>

      {/* Dreamy arched blush-pink & gold cloud-sky arena */}
      <div
        className="relative overflow-hidden rounded-t-[3.6rem] rounded-b-[2rem] border border-[#f5e1c3]/80 px-4 pb-0 pt-13 shadow-[0_24px_60px_rgba(142,102,96,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] sm:rounded-t-[4.8rem] sm:px-7"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 82%, rgba(245,240,230,0.94) 0%, rgba(246,214,212,0.72) 48%, transparent 78%), linear-gradient(180deg, #f5d4da 0%, #fae2e5 44%, #fef0ef 78%, #fff8f4 100%)',
        }}
      >
        {/* Subtle soft cloud puffs & ambient sparkles */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              'radial-gradient(ellipse 32% 72% at 16% 100%, rgba(255,255,255,0.72) 0%, transparent 75%), radial-gradient(ellipse 36% 78% at 50% 105%, rgba(255,253,249,0.85) 0%, transparent 75%), radial-gradient(ellipse 32% 72% at 84% 100%, rgba(255,255,255,0.72) 0%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle frosted side status pills — exact matching height & typography */}
        <div className="relative z-10 flex items-center justify-between gap-2 px-1">
          <div className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/90 bg-[#fcf9f4]/84 px-3.5 text-[#a86c6e] shadow-[0_4px_12px_rgba(142,102,96,0.08)] backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#cf8e98]" fill="currentColor" aria-hidden="true">
              <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
            </svg>
            <span
              className="whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.1em] tabular-nums sm:text-[0.76rem]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Total: {totalHearts}
            </span>
          </div>

          <div className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/90 bg-[#fcf9f4]/84 px-3.5 text-[#a86c6e] shadow-[0_4px_12px_rgba(142,102,96,0.08)] backdrop-blur-sm">
            <HourglassIcon
              progress={status === 'done' ? 1 : status === 'idle' ? 0 : sandProgress}
              running={status === 'playing'}
            />
            <span
              className="whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.1em] tabular-nums sm:text-[0.76rem]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {status === 'done' ? 'Finished' : formatTimer(timeLeft)}
            </span>
          </div>
        </div>

        <p className="relative z-10 mt-1 text-center text-[1.06rem] italic font-semibold text-[#70564e] sm:text-[1.14rem]">
          {status === 'playing'
            ? `Round: ${roundScore} caught — tap fast!`
            : 'Collect as many hearts as you can!'}
        </p>

        {/* Interactive play sky */}
        <div
          ref={arenaRef}
          className="relative z-10 mt-2 flex h-[17.5rem] w-full flex-col items-center justify-center sm:h-[18rem]"
        >
          {status === 'idle' && (
            <div className="relative z-20 flex flex-col items-center px-4 pb-20 text-center">
              <p className="max-w-[18rem] text-balance text-[1.12rem] italic font-semibold leading-[1.45] text-[#70564e]">
                Play as many rounds as you like — every heart flies into your blessing below!
              </p>
              <button
                type="button"
                onClick={startGame}
                className="blessing-gold-cta mt-4 cursor-pointer whitespace-nowrap rounded-full px-7 py-2.5 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-[#f5f0e6] transition hover:-translate-y-0.5 active:translate-y-0 focus:outline-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Start Game
              </button>
            </div>
          )}

          {status === 'playing' &&
            hearts.map((h) => {
              const isGold = h.variant === 'gold';
              return (
                <button
                  key={h.id}
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    catchHeart(h, e);
                  }}
                  aria-label="Catch heart"
                  className="heart-sky-float absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer touch-manipulation transition-transform duration-150 hover:scale-110 focus:outline-none"
                  style={{
                    left: `${h.left}%`,
                    top: `${h.top}%`,
                    animationDelay: h.floatDelay,
                    animationDuration: h.floatDuration,
                    rotate: `${h.tilt}deg`,
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    style={{ width: `${h.size}px`, height: `${h.size}px` }}
                    className={
                      isGold
                        ? 'drop-shadow-[0_0_14px_rgba(244,208,128,0.95)]'
                        : 'drop-shadow-[0_8px_14px_rgba(142,102,96,0.34)]'
                    }
                    fill={isGold ? '#fff8e3' : '#c58a8a'}
                    stroke={isGold ? '#e4b868' : '#ebb6ba'}
                    strokeWidth={isGold ? '1.35' : '0.8'}
                  >
                    <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
                  </svg>
                </button>
              );
            })}

          {status === 'done' && (
            <div className="date-bloom relative z-20 flex flex-col items-center px-4 pb-6 text-center">
              <p
                className="text-[0.74rem] font-semibold uppercase tracking-[0.26em] text-[#70564e]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Round Complete!
              </p>
              <h4
                className="mt-1 text-[clamp(2.1rem,7vw,2.65rem)] font-normal leading-tight text-[#a86c6e]"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                +{roundScore} {roundScore === 1 ? 'heart' : 'hearts'} caught!
              </h4>
              <p className="mt-1 max-w-[20rem] text-balance text-[1.08rem] italic font-semibold text-[#70564e]">
                {totalHearts > 0 ? (
                  <>
                    Total collected:{' '}
                    <strong className="not-italic font-semibold text-[#5a423a]">
                      {totalHearts} {totalHearts === 1 ? 'heart' : 'hearts'}
                    </strong>{' '}
                    — they&rsquo;ll fly into your blessing below!
                  </>
                ) : (
                  'No hearts caught yet — play again to add some love to your blessing!'
                )}
              </p>
              <button
                type="button"
                onClick={startGame}
                className="blessing-gold-cta mt-4 cursor-pointer whitespace-nowrap rounded-full px-7 py-2.5 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-[#f5f0e6] transition hover:-translate-y-0.5 active:translate-y-0 focus:outline-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Play Again
              </button>
            </div>
          )}

          {/* Visible flying hearts swooping straight into the woven basket */}
          {caughtFlights.map((f) => {
            const isGold = f.variant === 'gold';
            return (
              <svg
                key={f.id}
                viewBox="0 0 24 24"
                className="heart-into-basket pointer-events-none absolute z-[15]"
                style={{
                  left: `${f.startX}px`,
                  top: `${f.startY}px`,
                  width: `${f.size}px`,
                  height: `${f.size}px`,
                  '--bx': f.dx,
                  '--by': f.dy,
                  '--barc': f.arc,
                  filter: isGold
                    ? 'drop-shadow(0 0 12px rgba(244, 208, 128, 0.95))'
                    : 'drop-shadow(0 6px 12px rgba(142, 102, 96, 0.35))',
                }}
                fill={isGold ? '#fff8e3' : '#c58a8a'}
                stroke={isGold ? '#e4b868' : '#ebb6ba'}
                strokeWidth={isGold ? '1.35' : '0.8'}
                aria-hidden="true"
              >
                <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
              </svg>
            );
          })}

          {/* Woven basket anchored cleanly at the bottom center while idle/playing; hidden when finished */}
          {status !== 'done' && (
            <div className="absolute bottom-2 left-1/2 z-10 -translate-x-1/2">
              <WovenBasket pulse={basketPulse} count={totalHearts} basketRef={basketRef} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
