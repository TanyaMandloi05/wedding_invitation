import { useId } from 'react';

/**
 * Interactive frayed-edge dusty-blue silk chiffon ribbon & bow.
 *
 * Driven by a 5-stage physical choreography phase:
 *   'idle' -> 'loosening' -> 'unraveling' -> 'sliding' -> 'opened'
 *
 * All motion uses GPU-composited transforms, opacity, and subtle blur
 * for silky 60fps mobile performance.
 */
export function SilkRibbon({ phase, onUntie }) {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, '');

  const isIdle = phase === 'idle';
  const isLoosening = phase === 'loosening';
  const isUnraveling = phase === 'unraveling';
  const isSliding = phase === 'sliding';
  const isOpened = phase === 'opened';

  const bandSplitStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;

    if (isIdle || isLoosening) {
      return {
        transform: isLoosening ? `translateX(${dir * 2}%)` : 'translateX(0%)',
        opacity: 1,
        transition: 'transform 520ms cubic-bezier(0.32, 0.72, 0.25, 1), opacity 400ms ease',
      };
    }

    if (isUnraveling) {
      return {
        transform: `translateX(${dir * 12}%) translateY(${side === 'left' ? 3 : -2}px) rotate(${dir * -1.4}deg)`,
        opacity: 0.96,
        transition: 'transform 760ms cubic-bezier(0.37, 0, 0.22, 1), opacity 500ms ease',
      };
    }

    return {
      transform: `translateX(${dir * 138}%) translateY(${side === 'left' ? 28 : 20}px) rotate(${dir * -8}deg)`,
      opacity: 0,
      transition:
        'transform 980ms cubic-bezier(0.42, 0, 0.68, 1), opacity 720ms cubic-bezier(0.4, 0, 0.8, 1) 180ms',
    };
  };

  const vellumStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;
    if (isIdle || isLoosening) {
      return {
        transform: 'translateX(0%)',
        opacity: isLoosening ? 0.92 : 0.97,
        transition: 'transform 500ms ease, opacity 450ms ease',
      };
    }
    if (isUnraveling) {
      return {
        transform: `translateX(${dir * 18}%)`,
        opacity: 0.56,
        transition: 'transform 760ms cubic-bezier(0.35, 0, 0.25, 1), opacity 680ms ease',
      };
    }
    return {
      transform: `translateX(${dir * 115}%)`,
      opacity: 0,
      transition: 'transform 880ms cubic-bezier(0.4, 0, 0.7, 1), opacity 620ms ease',
    };
  };

  const loopStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;
    if (isIdle) {
      return {
        transformOrigin: side === 'left' ? '294px 86px' : '306px 86px',
        transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)',
        opacity: 1,
        transition: 'transform 480ms cubic-bezier(0.25, 0.9, 0.35, 1), opacity 350ms ease',
      };
    }
    if (isLoosening) {
      return {
        transformOrigin: side === 'left' ? '294px 86px' : '306px 86px',
        transform: `translate(${dir * 10}px, 10px) rotate(${dir * -10}deg) scale(0.95, 1.08)`,
        opacity: 1,
        transition: 'transform 500ms cubic-bezier(0.34, 1.15, 0.45, 1)',
      };
    }
    if (isUnraveling) {
      return {
        transformOrigin: side === 'left' ? '294px 86px' : '306px 86px',
        transform: `translate(${dir * 82}px, 2px) rotate(${dir * -4}deg) scale(1.42, 0.34)`,
        opacity: 0.94,
        transition: 'transform 700ms cubic-bezier(0.32, 0.02, 0.2, 1), opacity 500ms ease',
      };
    }
    return {
      transformOrigin: side === 'left' ? '294px 86px' : '306px 86px',
      transform: `translate(${dir * 260}px, 34px) rotate(${dir * -18}deg) scale(1.2, 0.24)`,
      opacity: 0,
      transition: 'transform 860ms cubic-bezier(0.45, 0, 0.72, 1), opacity 600ms ease 120ms',
    };
  };

  const tailStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;
    if (isIdle) {
      return {
        transformOrigin: side === 'left' ? '292px 88px' : '308px 88px',
        transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)',
        opacity: 1,
      };
    }
    if (isLoosening) {
      return {
        transformOrigin: side === 'left' ? '292px 88px' : '308px 88px',
        transform: `translate(${dir * -6}px, 22px) rotate(${dir * 6}deg) scale(0.96, 1.16)`,
        opacity: 1,
        transition: 'transform 520ms cubic-bezier(0.28, 1.1, 0.4, 1)',
      };
    }
    if (isUnraveling) {
      return {
        transformOrigin: side === 'left' ? '292px 88px' : '308px 88px',
        transform: `translate(${dir * 64}px, 34px) rotate(${dir * 24}deg) scale(1.06, 1.24)`,
        opacity: 0.9,
        transition: 'transform 720ms cubic-bezier(0.32, 0.05, 0.2, 1)',
      };
    }
    return {
      transformOrigin: side === 'left' ? '292px 88px' : '308px 88px',
      transform: `translate(${dir * 240}px, 76px) rotate(${dir * 38}deg) scale(1.05, 1.05)`,
      opacity: 0,
      transition: 'transform 900ms cubic-bezier(0.42, 0, 0.72, 1), opacity 600ms ease 100ms',
    };
  };

  const knotStyle = () => {
    if (isIdle) {
      return {
        transformOrigin: '300px 84px',
        transform: 'scale(1, 1) translateY(0px)',
        opacity: 1,
        transition: 'transform 420ms ease, opacity 350ms ease',
      };
    }
    if (isLoosening) {
      return {
        transformOrigin: '300px 84px',
        transform: 'scale(0.9, 1.12) translateY(3px)',
        opacity: 0.96,
        transition: 'transform 460ms cubic-bezier(0.32, 0.9, 0.4, 1)',
      };
    }
    if (isUnraveling) {
      return {
        transformOrigin: '300px 84px',
        transform: 'scale(1.55, 0.28) translateY(2px)',
        opacity: 0.12,
        transition: 'transform 560ms cubic-bezier(0.38, 0, 0.25, 1), opacity 420ms ease 120ms',
      };
    }
    return {
      transformOrigin: '300px 84px',
      transform: 'scale(2.1, 0.14)',
      opacity: 0,
      transition: 'transform 400ms ease, opacity 300ms ease',
    };
  };

  return (
    <div
      className={`absolute inset-0 z-20 flex items-center justify-center ${
        isOpened ? 'pointer-events-none' : ''
      }`}
      aria-hidden={isOpened}
    >
      {/* Translucent ivory cotton belly band beneath the silk ribbon to veil the names until untied */}
      <div className="pointer-events-none absolute inset-x-[-2.2%] top-1/2 -translate-y-1/2">
        <div className="relative h-[9.5rem] w-full sm:h-[11rem]">
          {/* Left vellum half */}
          <div
            className="absolute inset-y-0 left-0 w-[51%]"
            style={{
              ...vellumStyle('left'),
              background:
                'linear-gradient(180deg, rgba(250,247,241,0.18) 0%, rgba(246,241,233,0.92) 12%, rgba(244,238,228,0.96) 50%, rgba(246,241,233,0.92) 88%, rgba(235,227,214,0.22) 100%)',
              boxShadow:
                'inset 0 1px 0 rgba(255,253,249,0.85), inset 0 -1px 0 rgba(162,148,132,0.24), 0 10px 24px rgba(82,70,56,0.09)',
              backdropFilter: 'blur(3.5px)',
              WebkitBackdropFilter: 'blur(3.5px)',
              borderTop: '1px solid rgba(255, 253, 249, 0.72)',
              borderBottom: '1px solid rgba(188, 176, 160, 0.35)',
            }}
          />
          {/* Right vellum half */}
          <div
            className="absolute inset-y-0 right-0 w-[51%]"
            style={{
              ...vellumStyle('right'),
              background:
                'linear-gradient(180deg, rgba(250,247,241,0.18) 0%, rgba(246,241,233,0.92) 12%, rgba(244,238,228,0.96) 50%, rgba(246,241,233,0.92) 88%, rgba(235,227,214,0.22) 100%)',
              boxShadow:
                'inset 0 1px 0 rgba(255,253,249,0.85), inset 0 -1px 0 rgba(162,148,132,0.24), 0 10px 24px rgba(82,70,56,0.09)',
              backdropFilter: 'blur(3.5px)',
              WebkitBackdropFilter: 'blur(3.5px)',
              borderTop: '1px solid rgba(255, 253, 249, 0.72)',
              borderBottom: '1px solid rgba(188, 176, 160, 0.35)',
            }}
          />
        </div>
      </div>

      {/* Horizontal dusty-blue frayed silk chiffon wrap band */}
      <div className="pointer-events-none absolute inset-x-[-4.5%] top-1/2 -translate-y-1/2">
        <div className="relative h-9 w-full sm:h-11">
          {/* Left silk ribbon half */}
          <div
            className="absolute inset-y-0 left-0 w-[51.5%] overflow-hidden"
            style={{
              ...bandSplitStyle('left'),
              boxShadow:
                '0 10px 18px rgba(70, 82, 96, 0.22), 0 3px 6px rgba(62, 54, 46, 0.16)',
            }}
          >
            <div className="silk-band-surface relative h-full w-full">
              {/* Top & bottom delicate frayed chiffon borders */}
              <div className="ribbon-edge-top absolute inset-x-0 top-0 h-[3px] opacity-85" />
              <div className="ribbon-edge-top absolute inset-x-0 bottom-0 h-[3px] opacity-75" />
              {/* Subtle silk wrap fold shading near outer card edge */}
              <div
                className="absolute inset-y-0 left-0 w-7"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(64,78,96,0.34) 0%, rgba(110,130,152,0.1) 55%, transparent 100%)',
                }}
              />
              {/* Soft inner sheen ridge */}
              <div
                className="absolute inset-x-0 top-[26%] h-[18%]"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(240,247,255,0.42), rgba(240,247,255,0))',
                }}
              />
              {/* Idle moving light shimmer */}
              {isIdle && (
                <div
                  className="silk-shimmer absolute inset-y-0 left-0 w-24"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(255,255,255,0.58), transparent)',
                  }}
                />
              )}
            </div>
          </div>

          {/* Right silk ribbon half */}
          <div
            className="absolute inset-y-0 right-0 w-[51.5%] overflow-hidden"
            style={{
              ...bandSplitStyle('right'),
              boxShadow:
                '0 10px 18px rgba(70, 82, 96, 0.22), 0 3px 6px rgba(62, 54, 46, 0.16)',
            }}
          >
            <div className="silk-band-surface relative h-full w-full">
              <div className="ribbon-edge-top absolute inset-x-0 top-0 h-[3px] opacity-85" />
              <div className="ribbon-edge-top absolute inset-x-0 bottom-0 h-[3px] opacity-75" />
              <div
                className="absolute inset-y-0 right-0 w-7"
                style={{
                  background:
                    'linear-gradient(270deg, rgba(58,72,90,0.4) 0%, rgba(110,130,152,0.12) 55%, transparent 100%)',
                }}
              />
              <div
                className="absolute inset-x-0 top-[26%] h-[18%]"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(240,247,255,0.42), rgba(240,247,255,0))',
                }}
              />
              {isIdle && (
                <div
                  className="silk-shimmer absolute inset-y-0 left-0 w-24"
                  style={{
                    animationDelay: '0.35s',
                    background:
                      'linear-gradient(90deg, transparent, rgba(255,255,255,0.52), transparent)',
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sculpted center silk chiffon bow — interactive tap target */}
      <button
        type="button"
        onClick={isIdle ? onUntie : undefined}
        disabled={!isIdle}
        aria-label="Untie the ribbon to open the wedding invitation"
        className={`group absolute inset-x-[-6%] top-1/2 -translate-y-[30%] focus:outline-none ${
          isIdle ? 'cursor-pointer' : 'pointer-events-none cursor-default'
        }`}
      >
        <div
          className={`mx-auto w-full max-w-[38rem] transition-transform duration-300 ${
            isIdle ? 'group-hover:scale-[1.03] group-active:scale-[0.97]' : ''
          }`}
        >
          <svg
            viewBox="0 0 600 280"
            className={`h-auto w-full overflow-visible ${
              isIdle ? 'ribbon-idle-breathe' : ''
            }`}
          >
            <defs>
              {/* Soft upper loop silk gradient */}
              <linearGradient id={`silk-loop-l-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c5d4e4" />
                <stop offset="32%" stopColor="#9ab0c7" />
                <stop offset="70%" stopColor="#7c93ad" />
                <stop offset="100%" stopColor="#617892" />
              </linearGradient>
              <linearGradient id={`silk-loop-r-${safeId}`} x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#b8c9dc" />
                <stop offset="34%" stopColor="#92a8bf" />
                <stop offset="72%" stopColor="#748ca6" />
                <stop offset="100%" stopColor="#5c728c" />
              </linearGradient>
              <linearGradient id={`silk-tail-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#b4c5d7" />
                <stop offset="48%" stopColor="#8ca2ba" />
                <stop offset="100%" stopColor="#6c839d" />
              </linearGradient>
              <radialGradient id={`silk-knot-${safeId}`} cx="38%" cy="32%" r="72%">
                <stop offset="0%" stopColor="#c8d6e6" />
                <stop offset="45%" stopColor="#8ea4bc" />
                <stop offset="100%" stopColor="#5f7690" />
              </radialGradient>
              <filter id={`bow-shadow-${safeId}`} x="-20%" y="-20%" width="140%" height="150%">
                <feGaussianBlur stdDeviation="5.5" />
              </filter>
            </defs>

            {/* Soft diffuse shadow falling on card behind the bow */}
            <g
              opacity={isSliding || isOpened ? 0 : isUnraveling ? 0.14 : 0.34}
              filter={`url(#bow-shadow-${safeId})`}
              style={{ transition: 'opacity 600ms ease' }}
              fill="#3e4b59"
            >
              <ellipse cx="222" cy="96" rx="74" ry="26" transform="rotate(-12 222 96)" />
              <ellipse cx="378" cy="98" rx="74" ry="26" transform="rotate(11 378 98)" />
              <path d="M 288 106 C 266 154, 240 202, 206 238 L 236 246 C 266 206, 286 156, 300 112 Z" />
              <path d="M 312 106 C 334 156, 358 202, 392 238 L 364 246 C 334 206, 314 158, 300 112 Z" />
            </g>

            {/* Left hanging silk tail */}
            <g className={isIdle ? 'ribbon-idle-tail-left' : ''}>
              <g style={tailStyle('left')}>
                <path
                  d="M 294 94 C 280 128, 256 178, 214 236 L 234 228 L 246 246 C 276 196, 294 146, 304 102 Z"
                  fill={`url(#silk-tail-${safeId})`}
                  stroke="rgba(232, 240, 248, 0.55)"
                  strokeWidth="1.2"
                  strokeDasharray="3.5 1.8"
                  strokeLinejoin="round"
                />
                {/* Soft fabric fold highlight along tail */}
                <path
                  d="M 295 102 C 280 140, 256 184, 224 230"
                  fill="none"
                  stroke="rgba(244, 248, 252, 0.45)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* Right hanging silk tail */}
            <g className={isIdle ? 'ribbon-idle-tail-right' : ''}>
              <g style={tailStyle('right')}>
                <path
                  d="M 306 94 C 322 130, 344 180, 386 240 L 366 230 L 354 248 C 324 198, 306 148, 296 102 Z"
                  fill={`url(#silk-tail-${safeId})`}
                  stroke="rgba(232, 240, 248, 0.55)"
                  strokeWidth="1.2"
                  strokeDasharray="3.5 1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M 305 102 C 320 142, 344 186, 376 232"
                  fill="none"
                  stroke="rgba(240, 246, 252, 0.38)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* Left sculpted bow loop */}
            <g style={loopStyle('left')}>
              {/* Inner recessed back fold of the loop */}
              <path
                d="M 292 84 C 242 74, 180 56, 152 80 C 142 90, 156 112, 184 114 C 224 118, 266 100, 292 90 Z"
                fill="#607690"
                opacity="0.72"
              />
              {/* Front sunlit silk loop */}
              <path
                d="M 292 82 C 254 50, 184 26, 150 56 C 128 74, 138 112, 174 116 C 216 122, 262 100, 294 89 Z"
                fill={`url(#silk-loop-l-${safeId})`}
                stroke="rgba(235, 242, 250, 0.65)"
                strokeWidth="1.3"
                strokeDasharray="4 1.8"
              />
              {/* Soft inner loop hollow shadow */}
              <path
                d="M 274 84 C 236 68, 186 58, 166 76 C 158 84, 168 96, 190 98 C 222 100, 252 92, 274 86 Z"
                fill="rgba(56, 70, 88, 0.32)"
              />
              {/* Upper silk crease sheen highlight */}
              <path
                d="M 274 72 C 240 48, 188 38, 158 58"
                fill="none"
                stroke="rgba(246, 250, 255, 0.56)"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <path
                d="M 262 96 C 228 106, 196 110, 172 106"
                fill="none"
                stroke="rgba(232, 242, 252, 0.28)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>

            {/* Right sculpted bow loop */}
            <g style={loopStyle('right')}>
              <path
                d="M 308 84 C 358 74, 420 56, 448 80 C 458 90, 444 112, 416 114 C 376 118, 334 100, 308 90 Z"
                fill="#596f88"
                opacity="0.72"
              />
              <path
                d="M 308 82 C 346 50, 416 26, 450 56 C 472 74, 462 112, 426 116 C 384 122, 338 100, 306 89 Z"
                fill={`url(#silk-loop-r-${safeId})`}
                stroke="rgba(235, 242, 250, 0.62)"
                strokeWidth="1.3"
                strokeDasharray="4 1.8"
              />
              <path
                d="M 326 84 C 364 68, 414 58, 434 76 C 442 84, 432 96, 410 98 C 378 100, 348 92, 326 86 Z"
                fill="rgba(52, 66, 84, 0.34)"
              />
              <path
                d="M 326 72 C 360 48, 412 38, 442 58"
                fill="none"
                stroke="rgba(246, 250, 255, 0.48)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M 338 96 C 372 106, 404 110, 428 106"
                fill="none"
                stroke="rgba(232, 242, 252, 0.25)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>

            {/* Center cinched silk knot */}
            <g style={knotStyle()}>
              <rect
                x="280"
                y="62"
                width="40"
                height="44"
                rx="14"
                fill={`url(#silk-knot-${safeId})`}
                stroke="rgba(236, 244, 252, 0.5)"
                strokeWidth="1"
              />
              {/* Soft gather folds across the knot */}
              <path
                d="M 284 74 Q 300 79, 316 74 M 284 85 Q 300 90, 316 84 M 286 96 Q 300 100, 314 95"
                fill="none"
                stroke="rgba(58, 72, 90, 0.28)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M 286 69 Q 298 71, 312 67"
                fill="none"
                stroke="rgba(248, 251, 255, 0.52)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </button>
    </div>
  );
}
