import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Full-viewport translucent cream/blush opening veil with:
 *   1. A complete 100% edge-to-edge horizontal blush satin ribbon spanning
 *      every screen width cleanly (phone, laptop, and ultrawide desktop).
 *   2. Exact photorealistic blush satin bow & scalloped champagne-gold
 *      interlocking-hearts wax seal.
 *   3. Natural multi-step human untying choreography on tap:
 *      press & sparkle glint -> wax seal gently lifts off -> ribbon loosens,
 *      rotates & pulls outward smoothly from both sides -> satin straps slip
 *      off screen -> frosted veil flaps glide smoothly apart.
 */
export function SilkVeilOpening({ onTap, onPartStart, onOpenComplete, promptText }) {
  const [phase, setPhase] = useState('idle');
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const handleTap = useCallback(() => {
    if (phase !== 'idle') return;
    clearTimers();
    onTap?.();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('done');
      onOpenComplete?.();
      return;
    }

    // Phase 1: Brief tactile press + wax seal lifts free (0ms)
    setPhase('unseal');
    timersRef.current.push(
      // Phase 2: Hands smoothly tug & slip both ends of the silk bow outward (260ms)
      window.setTimeout(() => {
        setPhase('untie');
      }, 260),
      // Phase 3: Ribbon pulls wide & translucent veil flaps glide apart (940ms)
      window.setTimeout(() => {
        setPhase('parting');
        onPartStart?.();
      }, 940),
      // Phase 4: Clean unmount once curtains clear viewport (2320ms)
      window.setTimeout(() => {
        setPhase('done');
        onOpenComplete?.();
      }, 2320)
    );
  }, [phase, clearTimers, onTap, onPartStart, onOpenComplete]);

  if (phase === 'done') return null;

  const isIdle = phase === 'idle';
  const isUnsealing = phase === 'unseal';
  const isUntying = phase === 'untie' || phase === 'parting';
  const isParting = phase === 'parting';

  const curtainStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;
    return {
      transform: isParting ? `translateX(${dir * 102}%)` : 'translateX(0%)',
      transition: 'transform 1300ms cubic-bezier(0.62, 0.02, 0.18, 1)',
    };
  };

  // Horizontal full-viewport woven satin straps matched 1:1 from the bow photograph
  const strapTileStyle = (side) => ({
    top: '39.815%',
    height: '14.583%',
    width: '100vw',
    backgroundImage: `url('/images/opening-strap-${side}.webp')`,
    backgroundRepeat: 'repeat-x',
    backgroundSize: 'auto 100%',
    backgroundPosition: side === 'left' ? 'right center' : 'left center',
    filter: 'drop-shadow(0 10px 18px rgba(142, 102, 96, 0.16))',
  });

  // Left/right bow halves slip outward, un-curl slightly, and drop softly like real silk pulling loose
  const bowHalfStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;
    if (isIdle) {
      return {
        transform: 'translate3d(0, 0, 0) rotate(0deg) scale(1, 1)',
        opacity: 1,
        transition: 'transform 240ms ease',
      };
    }
    if (isUnsealing) {
      // Subtle finger-pinch anticipation tug before sliding free
      return {
        transform: `translate3d(${dir * 4}px, 1px, 0) rotate(${dir * -1}deg) scale(1.01, 0.98)`,
        opacity: 1,
        transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
      };
    }
    return {
      transform: `translate3d(${dir * 48}%, 26px, 0) rotate(${dir * -11}deg) scale(1.08, 0.86)`,
      opacity: 0,
      transition:
        'transform 980ms cubic-bezier(0.34, 0.06, 0.42, 1) 60ms, opacity 580ms ease 420ms',
    };
  };

  // Wax seal pops delicately upward & forward like fingers peeling it gently loose
  const sealStyle = () => {
    if (isIdle) {
      return {
        transform: 'translate3d(0, 0, 0) rotate(0deg) scale(1)',
        opacity: 1,
        filter: 'drop-shadow(0 6px 12px rgba(132, 86, 72, 0.28))',
      };
    }
    return {
      transform: 'translate3d(0, -68px, 0) rotate(-14deg) scale(1.18)',
      opacity: 0,
      filter: 'drop-shadow(0 20px 26px rgba(132, 86, 72, 0.14))',
      transition:
        'transform 640ms cubic-bezier(0.22, 0.9, 0.32, 1), opacity 420ms ease 200ms, filter 500ms ease',
    };
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Open wedding invitation"
    >
      {/* Left translucent frosted veil curtain */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
        style={{
          ...curtainStyle('left'),
          background:
            'linear-gradient(135deg, rgba(245, 240, 230, 0.64) 0%, rgba(247, 198, 199, 0.34) 100%)',
          backdropFilter: 'blur(3.5px)',
          WebkitBackdropFilter: 'blur(3.5px)',
          boxShadow: isParting ? '24px 0 60px rgba(142, 102, 96, 0.22)' : 'none',
        }}
      />

      {/* Right translucent frosted veil curtain */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
        style={{
          ...curtainStyle('right'),
          background:
            'linear-gradient(225deg, rgba(245, 240, 230, 0.64) 0%, rgba(247, 198, 199, 0.34) 100%)',
          backdropFilter: 'blur(3.5px)',
          WebkitBackdropFilter: 'blur(3.5px)',
          boxShadow: isParting ? '-24px 0 60px rgba(142, 102, 96, 0.22)' : 'none',
        }}
      />

      {/* Subtle delicate crease line right where the two veil flaps meet */}
      <div
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#d9c9b6]/55 to-transparent transition-opacity duration-500"
        style={{ opacity: isParting ? 0 : 0.7 }}
        aria-hidden="true"
      />

      {/* Whispered invitation title floating gracefully above the satin ribbon */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-[15%] flex flex-col items-center px-6 text-center transition-all duration-600 sm:top-[14%] ${isIdle ? 'opacity-100' : '-translate-y-5 opacity-0'
          }`}
      >
        <p
          className="text-[0.76rem] font-semibold uppercase tracking-[0.38em] text-[#70564e] sm:text-[0.86rem]"
          style={{
            fontFamily: 'var(--font-display)',
            textShadow: '0 1px 14px rgba(245,240,230,0.92)',
          }}
        >
          Wedding Invitation
        </p>
        <p
          className="mt-2.5 text-[clamp(2.75rem,9.6vw,4.35rem)] font-normal leading-none text-[#a86c6e]"
          style={{
            fontFamily: 'var(--font-script)',
            textShadow: '0 2px 18px rgba(245,240,230,0.92)',
          }}
        >
          Aalind &amp; Roshni
        </p>
      </div>

      {/* ─── FULL-WIDTH WOVEN SATIN RIBBON + BOW & WAX SEAL ─── */}
      <div className="pointer-events-none absolute inset-x-0 top-[54%] flex -translate-y-1/2 items-center justify-center sm:top-[53%]">
        <div
          className="relative flex w-full items-center justify-center"
          style={{ height: 'clamp(220px, 69vw, 430px)' }}
        >
          {/* Interactive centered 4:3 satin bow wrapper; seamless woven side straps attach directly to its edges so bow + straps move as ONE piece of silk! */}
          <button
            type="button"
            onClick={isIdle ? handleTap : undefined}
            disabled={!isIdle}
            aria-label="Tap the wax seal bow to untie the ribbon and open the wedding invitation"
            className={`group pointer-events-auto relative z-10 h-full aspect-[4/3] max-w-none shrink-0 focus:outline-none ${isIdle ? 'cursor-pointer' : 'pointer-events-none'
              }`}
          >
            {/* Idle state: ONE seamless continuous woven ribbon spanning 100% viewport width (0.0px color/height seam!) */}
            {isIdle && (
              <div className="pointer-events-none absolute inset-0">
                <div
                  className="absolute right-[calc(100%-2px)]"
                  style={strapTileStyle('left')}
                  aria-hidden="true"
                />
                <div
                  className="absolute left-[calc(100%-2px)]"
                  style={strapTileStyle('right')}
                  aria-hidden="true"
                />
                {/* Soft breathing champagne-gold halo strictly behind the wax seal */}
                <span
                  className="glow-breathe absolute left-1/2 top-[46.3%] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-40 sm:w-40"
                  style={{
                    background:
                      'radial-gradient(closest-side, rgba(232, 215, 185, 0.55) 0%, rgba(247, 198, 199, 0.2) 55%, transparent 100%)',
                  }}
                  aria-hidden="true"
                />
                <img
                  src="/images/opening-bow-seal.webp"
                  alt="Blush satin ribbon bow with interlocking hearts champagne-gold wax seal"
                  className="relative h-full w-full select-none object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  style={{
                    filter: 'drop-shadow(0 12px 24px rgba(142, 102, 96, 0.2))',
                  }}
                  draggable={false}
                />
              </div>
            )}

            {/* Animated untying layers: each side's woven strap + bow half pull outward TOGETHER as one real piece of silk */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ opacity: isIdle ? 0 : 1 }}
              aria-hidden="true"
            >
              {/* Left woven strap + left bow loop + sweeping left tail */}
              <div
                className="absolute inset-0"
                style={{
                  transformOrigin: '48% 46%',
                  ...bowHalfStyle('left'),
                }}
              >
                <div
                  className="absolute right-[calc(100%-2px)]"
                  style={strapTileStyle('left')}
                />
                <img
                  src="/images/opening-bow-left.webp"
                  alt=""
                  className="absolute inset-0 h-full w-full select-none object-contain"
                  style={{
                    filter: 'drop-shadow(0 10px 20px rgba(142, 102, 96, 0.2))',
                  }}
                  draggable={false}
                />
              </div>

              {/* Right woven strap + right bow loop + sweeping right tail */}
              <div
                className="absolute inset-0"
                style={{
                  transformOrigin: '52% 46%',
                  ...bowHalfStyle('right'),
                }}
              >
                <div
                  className="absolute left-[calc(100%-2px)]"
                  style={strapTileStyle('right')}
                />
                <img
                  src="/images/opening-bow-right.webp"
                  alt=""
                  className="absolute inset-0 h-full w-full select-none object-contain"
                  style={{
                    filter: 'drop-shadow(0 10px 20px rgba(142, 102, 96, 0.2))',
                  }}
                  draggable={false}
                />
              </div>

              {/* Soft champagne-gold sparkle ring glint when wax seal releases */}
              {(isUnsealing || isUntying) && (
                <span
                  className="calendar-heart-glow pointer-events-none absolute left-1/2 top-[46.3%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#e8d7b9]"
                  style={{
                    boxShadow: '0 0 28px rgba(232, 215, 185, 0.85)',
                  }}
                />
              )}

              {/* Metallic champagne-gold wax seal lifting cleanly upward & forward */}
              <img
                src="/images/opening-seal.webp"
                alt=""
                className="absolute inset-0 h-full w-full select-none object-contain"
                style={{
                  transformOrigin: '50% 46.3%',
                  ...sealStyle(),
                }}
                draggable={false}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Minimalist tap prompt */}
      <button
        type="button"
        onClick={handleTap}
        className={`prompt-gentle-pulse absolute bottom-[10%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#e8d7b9]/85 bg-[#f5f0e6]/82 px-6 py-2 text-[0.74rem] font-semibold uppercase tracking-[0.3em] text-[#5a423a] shadow-[0_6px_18px_rgba(142,102,96,0.12)] backdrop-blur-sm transition-all duration-500 hover:bg-[#f5f0e6] focus:outline-none sm:bottom-[12%] sm:text-[0.8rem] ${isIdle ? 'cursor-pointer opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
          }`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {promptText}
      </button>
    </div>
  );
}
