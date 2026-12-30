/**
 * Bespoke lightweight SVG ornaments for the Blessings Suite,
 * matching the ivory, dusty-blue, and subtle champagne-gold wedding palette.
 */

/**
 * Curved ivory ribbon banner perched across the top center of the Catch the Hearts arena.
 */
export function RibbonBanner({ title }) {
  return (
    <div className="relative flex flex-col items-center">
      <div className="relative flex items-center justify-center">
        {/* Left swallowtail */}
        <svg
          viewBox="0 0 46 44"
          className="relative -mr-4 mt-2.5 h-10 w-11 shrink-0 drop-shadow-[0_6px_10px_rgba(24,44,68,0.14)] sm:-mr-5 sm:h-11 sm:w-12"
          fill="none"
          aria-hidden="true"
        >
          <path d="M46 6H6l10 17L6 39h40V6Z" fill="url(#ribbonTailL)" />
          <path d="M46 6L36 16V44l10-5V6Z" fill="#c3d4e6" opacity="0.82" />
          <defs>
            <linearGradient id="ribbonTailL" x1="6" y1="6" x2="46" y2="39" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e5edf6" />
              <stop offset="100%" stopColor="#f8fbfe" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center ribbon band */}
        <div className="relative z-10 rounded-full border border-white/90 bg-gradient-to-b from-[#ffffff] via-[#f4f8fc] to-[#e3ecf5] px-6 py-1.5 shadow-[0_10px_22px_rgba(24,44,68,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] sm:px-9 sm:py-2">
          <h3
            className="whitespace-nowrap text-[clamp(2rem,7vw,2.65rem)] font-normal leading-none text-[#122c4a]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {title}
          </h3>
        </div>

        {/* Right swallowtail */}
        <svg
          viewBox="0 0 46 44"
          className="relative -ml-4 mt-2.5 h-10 w-11 shrink-0 drop-shadow-[0_6px_10px_rgba(24,44,68,0.14)] sm:-ml-5 sm:h-11 sm:w-12"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 6h40L30 23l10 16H0V6Z" fill="url(#ribbonTailR)" />
          <path d="M0 6l10 10v28L0 39V6Z" fill="#c3d4e6" opacity="0.82" />
          <defs>
            <linearGradient id="ribbonTailR" x1="40" y1="6" x2="0" y2="39" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e5edf6" />
              <stop offset="100%" stopColor="#f8fbfe" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

const BASKET_HEART_SLOTS = [
  { x: 0, y: 0, rot: 0, size: 21, variant: 'gold' },
  { x: -16, y: 3, rot: -16, size: 17, variant: 'navy' },
  { x: 16, y: 3, rot: 15, size: 17, variant: 'navy' },
  { x: -26, y: 6, rot: -24, size: 15, variant: 'gold' },
  { x: 26, y: 6, rot: 22, size: 15, variant: 'gold' },
  { x: -9, y: -9, rot: -8, size: 16, variant: 'navy' },
  { x: 10, y: -9, rot: 10, size: 16, variant: 'gold' },
  { x: 0, y: -15, rot: 2, size: 17, variant: 'navy' },
];

/**
 * Tactile woven basket with a satin dusty-blue bow and inner warm glow.
 * Visibly fills up with glowing navy & ivory-gold hearts as guests collect them,
 * and pulses with golden sparkles whenever a new heart lands inside.
 */
export function WovenBasket({ pulse = false, count = 0, basketRef = null }) {
  const visibleCount = count === 0 ? 1 : Math.min(BASKET_HEART_SLOTS.length, count);
  const visibleHearts = BASKET_HEART_SLOTS.slice(0, visibleCount);

  return (
    <div
      ref={basketRef}
      data-basket-anchor="true"
      className={`pointer-events-none relative flex flex-col items-center select-none ${
        pulse ? 'basket-catch-pop' : ''
      }`}
      aria-hidden="true"
    >
      {/* Warm golden glow radiating from inside basket */}
      <div
        className={`absolute -top-6 h-16 w-28 rounded-full transition-all duration-300 ${
          pulse ? 'scale-135 opacity-100' : count > 0 ? 'scale-110 opacity-90' : 'scale-100 opacity-70'
        }`}
        style={{
          background:
            'radial-gradient(closest-side, rgba(255, 244, 210, 0.96) 0%, rgba(242, 218, 162, 0.5) 55%, transparent 100%)',
        }}
      />

      {/* Tiny sparkle burst right above the rim when a heart lands */}
      {pulse && (
        <div className="pointer-events-none absolute -top-3 left-1/2 z-[4] -translate-x-1/2">
          <span className="basket-sparkle absolute -left-8 -top-2 h-2 w-2 rounded-full bg-[#fff7dc] shadow-[0_0_8px_#f3cf7b]" />
          <span className="basket-sparkle absolute -top-5 left-0 h-2.5 w-2.5 rounded-full bg-[#ffeebb] shadow-[0_0_10px_#f3cf7b]" />
          <span className="basket-sparkle absolute -top-1.5 left-7 h-2 w-2 rounded-full bg-[#d8e6f5] shadow-[0_0_8px_#7da2c9]" />
        </div>
      )}

      {/* Basket assembly with hearts visibly tucked BEHIND the front braided rim */}
      <div className="relative h-[5.1rem] w-[7.2rem]">
        {/* Back handle arch */}
        <svg
          viewBox="0 0 118 76"
          className="absolute bottom-0 left-0 z-[1] h-[4.55rem] w-full overflow-visible"
        >
          <path
            d="M28 24C28 6 90 6 90 24"
            stroke="#b6936a"
            strokeWidth="6.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M28 24C28 6 90 6 90 24"
            stroke="#e1c7a4"
            strokeWidth="2"
            strokeDasharray="5 5"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
          />
        </svg>

        {/* Glowing collected hearts nestled visibly inside the basket */}
        <div className="absolute bottom-[2.9rem] left-1/2 z-[2] h-0 w-0">
          {visibleHearts.map((slot, idx) => {
            const isGold = slot.variant === 'gold';
            const isMutedPlaceholder = count === 0;
            return (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                className="absolute transition-all duration-300"
                style={{
                  width: `${slot.size}px`,
                  height: `${slot.size}px`,
                  left: `${slot.x}px`,
                  top: `${slot.y}px`,
                  transform: `translate(-50%, -50%) rotate(${slot.rot}deg) scale(${
                    pulse && idx === visibleCount - 1 ? 1.25 : 1
                  })`,
                  opacity: isMutedPlaceholder ? 0.85 : 1,
                  filter: isGold
                    ? 'drop-shadow(0 0 7px rgba(246, 214, 136, 0.92))'
                    : 'drop-shadow(0 3px 6px rgba(22, 42, 66, 0.34))',
                }}
                fill={isGold ? '#fff8e2' : '#315278'}
                stroke={isGold ? '#e4be70' : '#8fb0d4'}
                strokeWidth={isGold ? '1.35' : '0.9'}
              >
                <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
              </svg>
            );
          })}
        </div>

        {/* Front woven basket body, rim & satin dusty-blue bow */}
        <svg
          viewBox="0 0 118 76"
          className="absolute bottom-0 left-0 z-[3] h-[4.55rem] w-full drop-shadow-[0_12px_18px_rgba(22,42,66,0.22)]"
        >
          <defs>
            <linearGradient id="basketBody" x1="16" y1="20" x2="102" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e5cfb0" />
              <stop offset="48%" stopColor="#c7a57b" />
              <stop offset="100%" stopColor="#9c7952" />
            </linearGradient>
            <linearGradient id="basketRim" x1="10" y1="16" x2="108" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ecd8bc" />
              <stop offset="50%" stopColor="#d1b187" />
              <stop offset="100%" stopColor="#a8845c" />
            </linearGradient>
            <linearGradient id="bowBlue" x1="36" y1="24" x2="82" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7d9ab8" />
              <stop offset="55%" stopColor="#4c6b8e" />
              <stop offset="100%" stopColor="#2c4868" />
            </linearGradient>
          </defs>

          {/* Basket body */}
          <path
            d="M15 24h88l-9 35c-1.8 6.8-8 11.5-15 11.5H39c-7 0-13.2-4.7-15-11.5L15 24Z"
            fill="url(#basketBody)"
            stroke="#8a6843"
            strokeWidth="1.2"
          />

          {/* Subtle woven crisscross lines */}
          <g stroke="#7c5a37" strokeWidth="1" opacity="0.34">
            <path d="M18 33h82M20 42h78M22 51h74M25 60h68" />
            <path d="M29 24l6 46M43 24l3 46M59 24v46M75 24l-3 46M89 24l-6 46" />
          </g>

          {/* Braided rim */}
          <rect x="11" y="18" width="96" height="9.5" rx="4.75" fill="url(#basketRim)" stroke="#8b6944" strokeWidth="1.1" />
          <path d="M16 22.8h86" stroke="#f7ebd8" strokeWidth="1.4" strokeDasharray="6 4" opacity="0.65" />

          {/* Satin dusty-blue bow centered on basket */}
          <g transform="translate(59, 34)">
            <path d="M-2 2C-10 10-16 17-20 23l9-2 4 5c2-8 5-15 7-24Z" fill="#3a5778" />
            <path d="M2 2c8 8 14 15 18 21l-9-2-4 5c-2-8-5-15-7-24Z" fill="#2f4b6a" />
            <path d="M0 0c-9-9-22-7-22 2s11 9 22 0Z" fill="url(#bowBlue)" />
            <path d="M0 0c9-9 22-7 22 2s-11 9-22 0Z" fill="url(#bowBlue)" />
            <ellipse cx="0" cy="1" rx="5.2" ry="4.4" fill="#6382a3" stroke="#2f4b6a" strokeWidth="0.9" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Exact sculpted dusty-blue satin ribbon draped edge-to-edge in a soft wave,
 * crowned with a 3D double-loop bow and a thick scalloped champagne-gold wax seal
 * stamped with a delicate recessed heart outline.
 */
export function EnvelopeBowSeal() {
  return (
    <div
      className="pointer-events-none relative z-20 -mb-[2.15rem] flex w-full items-center justify-center select-none sm:-mb-[3.55rem]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 120"
        preserveAspectRatio="xMidYMid meet"
        className="h-auto w-[96%] max-w-[36rem] overflow-visible drop-shadow-[0_8px_16px_rgba(24,44,68,0.18)]"
      >
        <defs>
          {/* Soft pearl-white card top lip peeking behind ribbon */}
          <linearGradient id="sealCardLip" x1="320" y1="36" x2="320" y2="118" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#edf3f9" />
          </linearGradient>

          {/* Silk ribbon draped left & right wave */}
          <linearGradient id="drapeBlueLeft" x1="30" y1="90" x2="300" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#b9cde0" />
            <stop offset="28%" stopColor="#89a8c8" />
            <stop offset="60%" stopColor="#b8cce0" />
            <stop offset="88%" stopColor="#6c8fb4" />
            <stop offset="100%" stopColor="#4f7299" />
          </linearGradient>
          <linearGradient id="drapeBlueRight" x1="610" y1="90" x2="340" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#b9cde0" />
            <stop offset="28%" stopColor="#89a8c8" />
            <stop offset="60%" stopColor="#b8cce0" />
            <stop offset="88%" stopColor="#6c8fb4" />
            <stop offset="100%" stopColor="#4f7299" />
          </linearGradient>

          {/* Sculpted satin bow outer & inner folds */}
          <linearGradient id="bowOuterL" x1="230" y1="12" x2="308" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d4e2ef" />
            <stop offset="35%" stopColor="#9ab6d2" />
            <stop offset="78%" stopColor="#6588ad" />
            <stop offset="100%" stopColor="#426285" />
          </linearGradient>
          <linearGradient id="bowOuterR" x1="410" y1="12" x2="332" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d4e2ef" />
            <stop offset="35%" stopColor="#9ab6d2" />
            <stop offset="78%" stopColor="#6588ad" />
            <stop offset="100%" stopColor="#426285" />
          </linearGradient>
          <linearGradient id="bowInnerHollow" x1="260" y1="30" x2="260" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#355273" />
            <stop offset="100%" stopColor="#6d8fae" />
          </linearGradient>

          {/* Thick scalloped pearl-silver & dusty-blue wax seal */}
          <radialGradient id="waxOuterGold" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#f5f8fc" />
            <stop offset="36%" stopColor="#cad9e8" />
            <stop offset="72%" stopColor="#8faac7" />
            <stop offset="100%" stopColor="#5d7b9b" />
          </radialGradient>
          <radialGradient id="waxInnerGold" cx="42%" cy="36%" r="64%">
            <stop offset="0%" stopColor="#edf3f9" />
            <stop offset="58%" stopColor="#b6cbe0" />
            <stop offset="100%" stopColor="#7796b7" />
          </radialGradient>

          <filter id="ribbonSoftShadow" x="-10%" y="-20%" width="120%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#1c3552" floodOpacity="0.22" />
          </filter>
          <filter id="waxDropShadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="3.5" stdDeviation="3.2" floodColor="#233b56" floodOpacity="0.32" />
          </filter>
        </defs>

        {/* Subtle arched ivory envelope lip rising behind the bow */}
        <path
          d="M28 118C130 62 246 44 320 44s190 18 292 74H28Z"
          fill="url(#sealCardLip)"
          opacity="0.96"
        />

        {/* Soft wave silk ribbon — left side */}
        <g filter="url(#ribbonSoftShadow)">
          <path
            d="M12 104C58 46 112 36 176 58c44 15 88 18 134 2V38c-46 14-90 12-134-4C108 10 54 32 10 100l2 4Z"
            fill="url(#drapeBlueLeft)"
          />
          {/* Subtle silk sheen highlight */}
          <path
            d="M28 84C68 38 114 34 176 55c42 14 84 16 128 3"
            stroke="#eef4fa"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.62"
            fill="none"
          />
          {/* Bottom shadowed silk fold edge */}
          <path
            d="M14 102C60 54 114 48 176 68c44 14 86 15 130 0"
            stroke="#4b6c90"
            strokeWidth="1.2"
            opacity="0.32"
            fill="none"
          />
        </g>

        {/* Soft wave silk ribbon — right side */}
        <g filter="url(#ribbonSoftShadow)">
          <path
            d="M628 104C582 46 528 36 464 58c-44 15-88 18-134 2V38c46 14 90 12 134-4 68-24 122-2 166 66l-2 4Z"
            fill="url(#drapeBlueRight)"
          />
          <path
            d="M612 84C572 38 526 34 464 55c-42 14-84 16-128 3"
            stroke="#eef4fa"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.62"
            fill="none"
          />
          <path
            d="M626 102C580 54 526 48 464 68c-44 14-86 15-130 0"
            stroke="#4b6c90"
            strokeWidth="1.2"
            opacity="0.32"
            fill="none"
          />
        </g>

        {/* Sculpted 3D double-loop satin bow (no dangling tails) */}
        <g filter="url(#ribbonSoftShadow)">
          {/* Left loop outer body */}
          <path
            d="M308 38C288 10 242 2 232 24c-8 18 4 44 36 42 16-1 28-8 40-16V38Z"
            fill="url(#bowOuterL)"
          />
          {/* Left loop shadowed inner opening */}
          <path
            d="M286 45c-18-6-36-2-39 8-3 8 10 13 28 11 10-1 18-5 24-10l-13-9Z"
            fill="url(#bowInnerHollow)"
            opacity="0.88"
          />
          {/* Left satin crease highlight */}
          <path
            d="M244 26c6-12 28-12 52 7"
            stroke="#edf4fb"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.68"
            fill="none"
          />

          {/* Right loop outer body */}
          <path
            d="M332 38c20-28 66-36 76-14 8 18-4 44-36 42-16-1-28-8-40-16V38Z"
            fill="url(#bowOuterR)"
          />
          {/* Right loop shadowed inner opening */}
          <path
            d="M354 45c18-6 36-2 39 8 3 8-10 13-28 11-10-1-18-5-24-10l13-9Z"
            fill="url(#bowInnerHollow)"
            opacity="0.88"
          />
          {/* Right satin crease highlight */}
          <path
            d="M396 26c-6-12-28-12-52 7"
            stroke="#edf4fb"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.68"
            fill="none"
          />
        </g>

        {/* Soft realistic scalloped brushed silver-blue wax seal */}
        <g transform="translate(320, 46)" filter="url(#waxDropShadow)">
          {/* Organic poured-wax scalloped outer rim */}
          <path
            d="M-30 -2C-31 -14-24 -25-13 -29-3 -33 9 -32 18 -27 28 -21 32 -10 31 2 30 14 23 25 11 29 0 33 -12 31 -21 24 -28 18 -31 8 -30 -2Z"
            fill="url(#waxOuterGold)"
            stroke="#f5f9fd"
            strokeWidth="1.2"
          />
          {/* Raised rim highlight arc */}
          <path
            d="M-24 -9C-20 -20-7 -27 7 -24"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.78"
            fill="none"
          />
          {/* Recessed inner stamp well */}
          <circle
            r="22.5"
            fill="url(#waxInnerGold)"
            stroke="#4c6b8e"
            strokeWidth="1.4"
            opacity="0.96"
          />
          <circle
            r="20.6"
            fill="none"
            stroke="#f2f7fc"
            strokeWidth="0.9"
            opacity="0.65"
          />
          {/* Embossed delicate heart outline in center */}
          <g transform="translate(0, 1.5)">
            <path
              d="M0 11.2s-10.2-6.5-12.8-12c-2.2-4.6.6-9.5 5.4-9.5 3 0 5.6 1.7 7.4 4.1 1.8-2.4 4.4-4.1 7.4-4.1 4.8 0 7.6 4.9 5.4 9.5-2.6 5.5-12.8 12-12.8 12Z"
              fill="none"
              stroke="#eef5fc"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(0.7, 0.9)"
              opacity="0.82"
            />
            <path
              d="M0 11.2s-10.2-6.5-12.8-12c-2.2-4.6.6-9.5 5.4-9.5 3 0 5.6 1.7 7.4 4.1 1.8-2.4 4.4-4.1 7.4-4.1 4.8 0 7.6 4.9 5.4 9.5-2.6 5.5-12.8 12-12.8 12Z"
              fill="none"
              stroke="#1f3b5c"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Minimal hairline divider anchored by a tiny champagne-gold ribbon bow.
 */
export function TinyBowDivider() {
  return (
    <div className="flex w-full items-center justify-center gap-4" aria-hidden="true">
      <span className="h-px flex-1 max-w-[18rem] bg-gradient-to-r from-transparent via-[#a08458]/40 to-[#a08458]/60" />
      <svg viewBox="0 0 44 26" className="h-6 w-10 shrink-0 text-[#a08458]" fill="none">
        <path
          d="M22 10C15 2 6 3 7 10c1 6 10 4 15 0ZM22 10c7-8 16-7 15 0-1 6-10 4-15 0Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 12l-6 11M24 12l6 11"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="22" cy="10.5" r="2.2" fill="#e8d6b6" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <span className="h-px flex-1 max-w-[18rem] bg-gradient-to-l from-transparent via-[#a08458]/40 to-[#a08458]/60" />
    </div>
  );
}

