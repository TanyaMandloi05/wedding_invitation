import { useId } from 'react';

/**
 * Full-viewport vertical + horizontal translucent silk cross-ribbon
 * crowned with a soft multi-layered satin bow right at the center seam.
 *
 * When tapped, the bow softens, unravels outward, and the cross straps
 * smoothly draw apart and vanish before the 3D embossed doors swing open.
 */
export function CrossRibbon({ phase, onOpen }) {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, '');

  const isIdle = phase === 'idle';
  const isUntying = phase === 'untie';
  const isDone = phase !== 'idle' && phase !== 'untie';

  const horizontalStyle = (side) => {
    const dir = side === 'left' ? -1 : 1;
    if (isIdle) {
      return {
        transform: 'translateX(0%)',
        opacity: 1,
        transition: 'transform 600ms ease, opacity 500ms ease',
      };
    }
    return {
      transform: `translateX(${dir * 112}%) translateY(${dir * -4}px)`,
      opacity: 0,
      transition:
        'transform 950ms cubic-bezier(0.45, 0, 0.65, 1) 180ms, opacity 680ms ease 260ms',
    };
  };

  const verticalStyle = (part) => {
    const dir = part === 'top' ? -1 : 1;
    if (isIdle) {
      return {
        transform: 'translateY(0%)',
        opacity: 1,
        transition: 'transform 600ms ease, opacity 500ms ease',
      };
    }
    return {
      transform: `translateY(${dir * 112}%)`,
      opacity: 0,
      transition:
        'transform 980ms cubic-bezier(0.45, 0, 0.65, 1) 200ms, opacity 680ms ease 260ms',
    };
  };

  const loopMotion = (side) => {
    const dir = side === 'left' ? -1 : 1;
    if (isIdle) {
      return {
        transformOrigin: side === 'left' ? '194px 104px' : '206px 104px',
        transform: 'translate(0px, 0px) rotate(0deg) scale(1, 1)',
        opacity: 1,
      };
    }
    return {
      transformOrigin: side === 'left' ? '194px 104px' : '206px 104px',
      transform: `translate(${dir * 92}px, 28px) rotate(${dir * -24}deg) scale(1.24, 0.36)`,
      opacity: 0,
      transition:
        'transform 880ms cubic-bezier(0.36, 0.04, 0.52, 1), opacity 620ms ease 260ms',
    };
  };

  const tailMotion = (side) => {
    const dir = side === 'left' ? -1 : 1;
    if (isIdle) {
      return {
        transformOrigin: side === 'left' ? '194px 110px' : '206px 110px',
        transform: 'translate(0px, 0px) rotate(0deg)',
        opacity: 1,
      };
    }
    return {
      transformOrigin: side === 'left' ? '194px 110px' : '206px 110px',
      transform: `translate(${dir * 52}px, 94px) rotate(${dir * 18}deg)`,
      opacity: 0,
      transition:
        'transform 920ms cubic-bezier(0.34, 0.04, 0.58, 1), opacity 620ms ease 250ms',
    };
  };

  const knotMotion = () => {
    if (isIdle) {
      return {
        transformOrigin: '200px 106px',
        transform: 'scale(1, 1)',
        opacity: 1,
      };
    }
    return {
      transformOrigin: '200px 106px',
      transform: 'scale(1.5, 0.25) translateY(8px)',
      opacity: 0,
      transition: 'transform 560ms ease 60ms, opacity 420ms ease 180ms',
    };
  };

  return (
    <div
      className={`absolute inset-0 z-40 overflow-hidden ${
        isDone ? 'pointer-events-none opacity-0' : ''
      }`}
      aria-hidden={isDone}
    >
      {/* ─── VERTICAL SILK RIBBON STRAP (running full height along the center seam) ─── */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 flex w-[13px] -translate-x-1/2 flex-col sm:w-[15px]">
        {/* Top half */}
        <div
          className="relative h-[50.5%] w-full overflow-hidden"
          style={{
            ...verticalStyle('top'),
            background:
              'linear-gradient(90deg, rgba(114, 134, 158, 0.85) 0%, rgba(164, 184, 206, 0.94) 30%, rgba(212, 224, 238, 0.96) 52%, rgba(142, 164, 188, 0.92) 78%, rgba(98, 118, 142, 0.85) 100%)',
            boxShadow: '2px 0 8px rgba(74, 66, 56, 0.22), -1px 0 4px rgba(74, 66, 56, 0.14)',
          }}
        >
          <div className="silk-shimmer absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-white/45 to-transparent" />
        </div>
        {/* Bottom half */}
        <div
          className="relative h-[50.5%] w-full overflow-hidden"
          style={{
            ...verticalStyle('bottom'),
            background:
              'linear-gradient(90deg, rgba(114, 134, 158, 0.85) 0%, rgba(164, 184, 206, 0.94) 30%, rgba(212, 224, 238, 0.96) 52%, rgba(142, 164, 188, 0.92) 78%, rgba(98, 118, 142, 0.85) 100%)',
            boxShadow: '2px 0 8px rgba(74, 66, 56, 0.22), -1px 0 4px rgba(74, 66, 56, 0.14)',
          }}
        />
      </div>

      {/* ─── HORIZONTAL SILK RIBBON STRAP (wrapping full width across both doors) ─── */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 flex h-[13px] -translate-y-1/2 sm:h-[15px]">
        {/* Left half */}
        <div
          className="relative h-full w-[50.5%] overflow-hidden"
          style={{
            ...horizontalStyle('left'),
            background:
              'linear-gradient(180deg, rgba(216, 226, 238, 0.96) 0%, rgba(154, 174, 198, 0.94) 32%, rgba(124, 146, 170, 0.96) 66%, rgba(96, 116, 140, 0.9) 100%)',
            boxShadow: '0 4px 10px rgba(70, 62, 52, 0.24), 0 -1px 3px rgba(255, 255, 255, 0.45)',
          }}
        />
        {/* Right half */}
        <div
          className="relative h-full w-[50.5%] overflow-hidden"
          style={{
            ...horizontalStyle('right'),
            background:
              'linear-gradient(180deg, rgba(216, 226, 238, 0.96) 0%, rgba(154, 174, 198, 0.94) 32%, rgba(124, 146, 170, 0.96) 66%, rgba(96, 116, 140, 0.9) 100%)',
            boxShadow: '0 4px 10px rgba(70, 62, 52, 0.24), 0 -1px 3px rgba(255, 255, 255, 0.45)',
          }}
        />
      </div>

      {/* ─── CENTER INTERACTIVE MULTI-LAYERED SILK BOW ─── */}
      <button
        type="button"
        onClick={isIdle ? onOpen : undefined}
        disabled={!isIdle}
        aria-label="Tap the ribbon bow to open the wedding invitation"
        className={`group absolute left-1/2 top-1/2 w-[84%] max-w-[24rem] -translate-x-1/2 -translate-y-[42%] focus:outline-none ${
          isIdle ? 'cursor-pointer' : 'pointer-events-none cursor-default'
        }`}
      >
        <div
          className={`w-full transition-transform duration-300 ${
            isIdle ? 'group-hover:scale-[1.035] group-active:scale-[0.96]' : ''
          }`}
        >
          <svg
            viewBox="0 0 400 250"
            className={`h-auto w-full overflow-visible ${
              isIdle ? 'ribbon-idle-breathe' : ''
            }`}
          >
            <defs>
              {/* Sheer ivory-dusted silk loop highlight */}
              <linearGradient id={`bow-sheer-l-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fdfbf7" stopOpacity="0.96" />
                <stop offset="45%" stopColor="#dce5ef" stopOpacity="0.88" />
                <stop offset="80%" stopColor="#9db2c8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#6f87a2" stopOpacity="0.92" />
              </linearGradient>
              <linearGradient id={`bow-sheer-r-${safeId}`} x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fcfaf6" stopOpacity="0.94" />
                <stop offset="42%" stopColor="#d4dfec" stopOpacity="0.86" />
                <stop offset="78%" stopColor="#96acc2" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#667e98" stopOpacity="0.92" />
              </linearGradient>
              {/* Warm dusty-blue satin backing loops for real depth */}
              <linearGradient id={`bow-accent-l-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c1cfdf" />
                <stop offset="52%" stopColor="#8fa5bd" />
                <stop offset="100%" stopColor="#5d748f" />
              </linearGradient>
              <linearGradient id={`bow-accent-r-${safeId}`} x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#bac9db" />
                <stop offset="52%" stopColor="#879db5" />
                <stop offset="100%" stopColor="#576e88" />
              </linearGradient>
              <radialGradient id={`bow-knot-${safeId}`} cx="38%" cy="32%" r="72%">
                <stop offset="0%" stopColor="#f5f8fc" />
                <stop offset="48%" stopColor="#9eb3c9" />
                <stop offset="100%" stopColor="#5d748f" />
              </radialGradient>
              <filter id={`bow-drop-${safeId}`} x="-25%" y="-25%" width="150%" height="160%">
                <feGaussianBlur stdDeviation="6.5" />
              </filter>
            </defs>

            {/* Soft realistic shadow cast against the embossed doors */}
            <g
              opacity={isUntying || isDone ? 0 : 0.34}
              filter={`url(#bow-drop-${safeId})`}
              fill="#49423a"
              style={{ transition: 'opacity 550ms ease' }}
            >
              <ellipse cx="136" cy="112" rx="64" ry="28" transform="rotate(-14 136 112)" />
              <ellipse cx="264" cy="114" rx="64" ry="28" transform="rotate(14 264 114)" />
              <path d="M 192 126 C 170 164, 146 202, 124 234 L 150 236 C 170 202, 186 168, 200 132 Z" />
              <path d="M 208 126 C 230 164, 254 202, 276 234 L 250 236 C 230 202, 214 168, 200 132 Z" />
            </g>

            {/* Left flowing ribbon tail */}
            <g className={isIdle ? 'ribbon-idle-tail-left' : ''} style={{ transformOrigin: '194px 110px' }}>
              <g style={tailMotion('left')}>
                <path
                  d="M 195 112 C 176 144, 148 188, 114 228 L 132 222 L 140 236 C 166 196, 186 154, 202 118 Z"
                  fill={`url(#bow-accent-l-${safeId})`}
                  stroke="rgba(242, 246, 252, 0.72)"
                  strokeWidth="1.2"
                  strokeDasharray="3.5 1.5"
                />
                <path
                  d="M 196 118 C 178 150, 152 192, 124 224"
                  fill="none"
                  stroke="rgba(255, 254, 251, 0.56)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* Right flowing ribbon tail */}
            <g className={isIdle ? 'ribbon-idle-tail-right' : ''} style={{ transformOrigin: '206px 110px' }}>
              <g style={tailMotion('right')}>
                <path
                  d="M 205 112 C 224 144, 252 188, 286 228 L 268 222 L 260 236 C 234 196, 214 154, 198 118 Z"
                  fill={`url(#bow-accent-r-${safeId})`}
                  stroke="rgba(242, 246, 252, 0.72)"
                  strokeWidth="1.2"
                  strokeDasharray="3.5 1.5"
                />
                <path
                  d="M 204 118 C 222 150, 248 192, 276 224"
                  fill="none"
                  stroke="rgba(255, 254, 251, 0.5)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* Left layered bow loops (back satin + front sheer ivory-blue organza) */}
            <g style={loopMotion('left')}>
              {/* Lower secondary satin loop */}
              <path
                d="M 194 108 C 154 112, 102 104, 72 126 C 62 134, 76 146, 108 142 C 142 138, 174 122, 196 112 Z"
                fill={`url(#bow-accent-l-${safeId})`}
                stroke="rgba(235, 243, 252, 0.65)"
                strokeWidth="1.1"
              />
              {/* Main upper sheer silk-organza loop */}
              <path
                d="M 196 104 C 164 68, 114 44, 86 68 C 66 86, 76 118, 112 122 C 146 126, 178 112, 196 107 Z"
                fill={`url(#bow-sheer-l-${safeId})`}
                stroke="rgba(255, 254, 250, 0.85)"
                strokeWidth="1.2"
              />
              {/* Inner loop shadow fold */}
              <path
                d="M 182 104 C 154 88, 118 76, 102 90 C 94 98, 102 108, 122 110 C 146 112, 166 108, 182 105 Z"
                fill="rgba(78, 96, 118, 0.22)"
              />
              {/* Sunlit ridge highlight */}
              <path
                d="M 182 94 C 154 68, 114 58, 94 74"
                fill="none"
                stroke="rgba(255, 255, 255, 0.78)"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </g>

            {/* Right layered bow loops */}
            <g style={loopMotion('right')}>
              <path
                d="M 206 108 C 246 112, 298 104, 328 126 C 338 134, 324 146, 292 142 C 258 138, 226 122, 204 112 Z"
                fill={`url(#bow-accent-r-${safeId})`}
                stroke="rgba(235, 243, 252, 0.65)"
                strokeWidth="1.1"
              />
              <path
                d="M 204 104 C 236 68, 286 44, 314 68 C 334 86, 324 118, 288 122 C 254 126, 222 112, 204 107 Z"
                fill={`url(#bow-sheer-r-${safeId})`}
                stroke="rgba(255, 254, 250, 0.85)"
                strokeWidth="1.2"
              />
              <path
                d="M 218 104 C 246 88, 282 76, 298 90 C 306 98, 298 108, 278 110 C 254 112, 234 108, 218 105 Z"
                fill="rgba(74, 92, 114, 0.24)"
              />
              <path
                d="M 218 94 C 246 68, 286 58, 306 74"
                fill="none"
                stroke="rgba(255, 255, 255, 0.72)"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
            </g>

            {/* Center cinched silk knot */}
            <g style={knotMotion()}>
              <rect
                x="184"
                y="90"
                width="32"
                height="32"
                rx="13"
                fill={`url(#bow-knot-${safeId})`}
                stroke="rgba(255, 254, 250, 0.78)"
                strokeWidth="1.1"
              />
              <path
                d="M 188 100 Q 200 104, 212 100 M 188 110 Q 200 114, 212 110"
                fill="none"
                stroke="rgba(68, 84, 104, 0.26)"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <circle cx="195" cy="98" r="3.4" fill="rgba(255,255,255,0.52)" />
            </g>
          </svg>
        </div>
      </button>
    </div>
  );
}
