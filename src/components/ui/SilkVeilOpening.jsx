import { useCallback, useId, useEffect, useRef, useState } from 'react';

/**
 * Full-viewport translucent frosted opening veil tied with a slender satin
 * ribbon and bow. Displays the live AtmosphericCanvas seamlessly right through
 * the veil with ZERO center split; smoothly parts open edge-to-edge on tap.
 */
export function SilkVeilOpening({ onTap, onPartStart, onOpenComplete, promptText }) {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, '');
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

    setPhase('untie');
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('parting');
        onPartStart?.();
      }, 780),
      window.setTimeout(() => {
        setPhase('done');
        onOpenComplete?.();
      }, 2050)
    );
  }, [phase, clearTimers, onTap, onPartStart, onOpenComplete]);

  if (phase === 'done') return null;

  const isIdle = phase === 'idle';
  const isParting = phase === 'parting';

  const curtainStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;
    return {
      transform: isParting ? `translateX(${dir * 102}%)` : 'translateX(0%)',
      transition: 'transform 1250ms cubic-bezier(0.65, 0, 0.2, 1)',
    };
  };

  const strapHStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;
    if (isIdle) return { transform: 'translateX(0%)', opacity: 1 };
    return {
      transform: `translateX(${dir * 115}%)`,
      opacity: 0,
      transition: 'transform 820ms cubic-bezier(0.45, 0, 0.65, 1) 140ms, opacity 580ms ease 220ms',
    };
  };

  const loopStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;
    if (isIdle) return { transformOrigin: side === 'left' ? '194px 104px' : '206px 104px' };
    return {
      transformOrigin: side === 'left' ? '194px 104px' : '206px 104px',
      transform: `translate(${dir * 86}px, 24px) rotate(${dir * -20}deg) scale(1.22, 0.34)`,
      opacity: 0,
      transition: 'transform 760ms cubic-bezier(0.36, 0.04, 0.52, 1), opacity 520ms ease 180ms',
    };
  };

  const tailStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;
    if (isIdle) return { transformOrigin: side === 'left' ? '194px 110px' : '206px 110px' };
    return {
      transformOrigin: side === 'left' ? '194px 110px' : '206px 110px',
      transform: `translate(${dir * 46}px, 82px) rotate(${dir * 16}deg)`,
      opacity: 0,
      transition: 'transform 820ms cubic-bezier(0.34, 0.04, 0.58, 1), opacity 520ms ease 180ms',
    };
  };

  const knotStyle = () => {
    if (isIdle) return { transformOrigin: '200px 106px' };
    return {
      transformOrigin: '200px 106px',
      transform: 'scale(1.5, 0.25) translateY(6px)',
      opacity: 0,
      transition: 'transform 480ms ease 40ms, opacity 360ms ease 120ms',
    };
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Open wedding invitation"
    >
      {/* Left translucent frosted veil gliding smoothly apart over the live canvas */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
        style={{
          ...curtainStyle('left'),
          background: 'rgba(182, 200, 220, 0.24)',
          backdropFilter: 'blur(3px)',
          WebkitBackdropFilter: 'blur(3px)',
          boxShadow: isParting ? '24px 0 60px rgba(34, 52, 72, 0.22)' : 'none',
        }}
      />

      {/* Right translucent frosted veil gliding smoothly apart over the live canvas */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
        style={{
          ...curtainStyle('right'),
          background: 'rgba(182, 200, 220, 0.24)',
          backdropFilter: 'blur(3px)',
          WebkitBackdropFilter: 'blur(3px)',
          boxShadow: isParting ? '-24px 0 60px rgba(34, 52, 72, 0.22)' : 'none',
        }}
      />

      {/* Slender horizontal dusty-blue silk ribbon */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-1/2 flex h-[14px] -translate-y-1/2 sm:h-[16px] ${
          isParting ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ transition: 'opacity 300ms ease' }}
      >
        <div
          className="relative h-full w-1/2 overflow-hidden"
          style={{
            ...strapHStyle('left'),
            background:
              'linear-gradient(180deg, rgba(226, 235, 245, 0.95) 0%, rgba(162, 182, 204, 0.95) 36%, rgba(124, 148, 174, 0.98) 72%, rgba(98, 120, 146, 0.92) 100%)',
            boxShadow: '0 6px 18px rgba(62, 78, 96, 0.18)',
          }}
        >
          <div className="silk-shimmer absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
        </div>
        <div
          className="relative h-full w-1/2 overflow-hidden"
          style={{
            ...strapHStyle('right'),
            background:
              'linear-gradient(180deg, rgba(226, 235, 245, 0.95) 0%, rgba(162, 182, 204, 0.95) 36%, rgba(124, 148, 174, 0.98) 72%, rgba(98, 120, 146, 0.92) 100%)',
            boxShadow: '0 6px 18px rgba(62, 78, 96, 0.18)',
          }}
        />
      </div>

      {/* Whispered invitation title floating cleanly in luminous center space */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-[26%] flex flex-col items-center px-6 text-center transition-all duration-500 ${
          isIdle ? 'opacity-100' : '-translate-y-4 opacity-0'
        }`}
      >
        <p
          className="text-[0.76rem] font-semibold uppercase tracking-[0.36em] text-[#143050] sm:text-[0.84rem]"
          style={{ fontFamily: 'var(--font-display)', textShadow: '0 1px 12px rgba(255,255,255,0.55)' }}
        >
          Wedding Invitation
        </p>
        <p
          className="mt-2.5 text-[clamp(2.6rem,9.4vw,4.1rem)] font-normal leading-none text-[#122c4a]"
          style={{ fontFamily: 'var(--font-script)', textShadow: '0 2px 16px rgba(255,255,255,0.52)' }}
        >
          Aalind &amp; Roshni
        </p>
      </div>

      {/* Interactive centered silk satin bow */}
      <button
        type="button"
        onClick={isIdle ? handleTap : undefined}
        disabled={!isIdle}
        aria-label="Tap the bow to untie the ribbon and open the wedding invitation"
        className={`group absolute left-1/2 top-1/2 w-[78vw] max-w-[24rem] -translate-x-1/2 -translate-y-[42%] focus:outline-none ${
          isIdle ? 'cursor-pointer' : 'pointer-events-none'
        }`}
      >
        <div
          className={`w-full transition-transform duration-300 ${
            isIdle ? 'group-hover:scale-[1.04] group-active:scale-[0.96]' : ''
          }`}
        >
          <svg
            viewBox="0 0 400 250"
            className={`h-auto w-full overflow-visible ${isIdle ? 'ribbon-idle-breathe' : ''}`}
          >
            <defs>
              <linearGradient id={`sv-sheer-l-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f5f8fc" stopOpacity="0.96" />
                <stop offset="48%" stopColor="#c7d6e6" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#728ca8" stopOpacity="0.94" />
              </linearGradient>
              <linearGradient id={`sv-sheer-r-${safeId}`} x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f5f8fc" stopOpacity="0.96" />
                <stop offset="48%" stopColor="#c0d1e2" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#6a84a1" stopOpacity="0.94" />
              </linearGradient>
              <linearGradient id={`sv-tail-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#bdd0e2" />
                <stop offset="55%" stopColor="#8ca4be" />
                <stop offset="100%" stopColor="#627b96" />
              </linearGradient>
              <radialGradient id={`sv-knot-${safeId}`} cx="38%" cy="32%" r="72%">
                <stop offset="0%" stopColor="#f2f6fb" />
                <stop offset="50%" stopColor="#9ab1c8" />
                <stop offset="100%" stopColor="#5e7691" />
              </radialGradient>
              <filter id={`sv-shadow-${safeId}`} x="-25%" y="-25%" width="150%" height="160%">
                <feGaussianBlur stdDeviation="7" />
              </filter>
            </defs>

            <g
              opacity={isIdle ? 0.24 : 0}
              filter={`url(#sv-shadow-${safeId})`}
              fill="#35485c"
              style={{ transition: 'opacity 450ms ease' }}
            >
              <ellipse cx="136" cy="112" rx="64" ry="26" transform="rotate(-14 136 112)" />
              <ellipse cx="264" cy="114" rx="64" ry="26" transform="rotate(14 264 114)" />
              <path d="M 192 126 C 170 164, 146 202, 124 234 L 150 236 C 170 202, 186 168, 200 132 Z" />
              <path d="M 208 126 C 230 164, 254 202, 276 234 L 250 236 C 230 202, 214 168, 200 132 Z" />
            </g>

            <g className={isIdle ? 'ribbon-idle-tail-left' : ''}>
              <g style={tailStyle('left')}>
                <path
                  d="M 195 112 C 176 144, 148 188, 114 228 L 132 222 L 140 236 C 166 196, 186 154, 202 118 Z"
                  fill={`url(#sv-tail-${safeId})`}
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="1.2"
                />
              </g>
            </g>
            <g className={isIdle ? 'ribbon-idle-tail-right' : ''}>
              <g style={tailStyle('right')}>
                <path
                  d="M 205 112 C 224 144, 252 188, 286 228 L 268 222 L 260 236 C 234 196, 214 154, 198 118 Z"
                  fill={`url(#sv-tail-${safeId})`}
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="1.2"
                />
              </g>
            </g>

            <g style={loopStyle('left')}>
              <path
                d="M 196 104 C 164 68, 114 44, 86 68 C 66 86, 76 118, 112 122 C 146 126, 178 112, 196 107 Z"
                fill={`url(#sv-sheer-l-${safeId})`}
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="1.2"
              />
              <path
                d="M 182 104 C 154 88, 118 76, 102 90 C 94 98, 102 108, 122 110 C 146 112, 166 108, 182 105 Z"
                fill="rgba(68,88,110,0.22)"
              />
              <path
                d="M 182 94 C 154 68, 114 58, 94 74"
                fill="none"
                stroke="rgba(255,255,255,0.82)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </g>

            <g style={loopStyle('right')}>
              <path
                d="M 204 104 C 236 68, 286 44, 314 68 C 334 86, 324 118, 288 122 C 254 126, 222 112, 204 107 Z"
                fill={`url(#sv-sheer-r-${safeId})`}
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="1.2"
              />
              <path
                d="M 218 104 C 246 88, 282 76, 298 90 C 306 98, 298 108, 278 110 C 254 112, 234 108, 218 105 Z"
                fill="rgba(68,88,110,0.22)"
              />
              <path
                d="M 218 94 C 246 68, 286 58, 306 74"
                fill="none"
                stroke="rgba(255,255,255,0.78)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            <g style={knotStyle()}>
              <rect
                x="184"
                y="90"
                width="32"
                height="32"
                rx="13"
                fill={`url(#sv-knot-${safeId})`}
                stroke="rgba(255,255,255,0.8)"
                strokeWidth="1.1"
              />
              <path
                d="M 188 100 Q 200 104, 212 100 M 188 110 Q 200 114, 212 110"
                fill="none"
                stroke="rgba(62,78,98,0.25)"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </button>

      {/* Clean minimalist tap prompt */}
      <button
        type="button"
        onClick={handleTap}
        className={`prompt-gentle-pulse absolute bottom-[18%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.8rem] font-semibold uppercase tracking-[0.34em] text-[#143050] transition-all duration-500 hover:text-[#0c223c] focus:outline-none sm:text-[0.86rem] ${
          isIdle ? 'cursor-pointer opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
        style={{ fontFamily: 'var(--font-display)', textShadow: '0 1px 12px rgba(255,255,255,0.58)' }}
      >
        {promptText}
      </button>
    </div>
  );
}
