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
          className="relative -mr-4 mt-2.5 h-10 w-11 shrink-0 drop-shadow-[0_6px_10px_rgba(142,102,96,0.14)] sm:-mr-5 sm:h-11 sm:w-12"
          fill="none"
          aria-hidden="true"
        >
          <path d="M46 6H6l10 17L6 39h40V6Z" fill="url(#ribbonTailL)" />
          <path d="M46 6L36 16V44l10-5V6Z" fill="#f3cfd4" opacity="0.82" />
          <defs>
            <linearGradient id="ribbonTailL" x1="6" y1="6" x2="46" y2="39" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f5dedd" />
              <stop offset="100%" stopColor="#fff9f6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center ribbon band */}
        <div className="relative z-10 rounded-full border border-[#f3dfc0]/80 bg-gradient-to-b from-[#ffffff] via-[#fff9f8] to-[#f7dcda] px-6 py-1.5 shadow-[0_10px_22px_rgba(142,102,96,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] sm:px-9 sm:py-2">
          <h3
            className="whitespace-nowrap text-[clamp(2rem,7vw,2.65rem)] font-normal leading-none text-[#a86c6e]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {title}
          </h3>
        </div>

        {/* Right swallowtail */}
        <svg
          viewBox="0 0 46 44"
          className="relative -ml-4 mt-2.5 h-10 w-11 shrink-0 drop-shadow-[0_6px_10px_rgba(142,102,96,0.14)] sm:-ml-5 sm:h-11 sm:w-12"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 6h40L30 23l10 16H0V6Z" fill="url(#ribbonTailR)" />
          <path d="M0 6l10 10v28L0 39V6Z" fill="#f3cfd4" opacity="0.82" />
          <defs>
            <linearGradient id="ribbonTailR" x1="40" y1="6" x2="0" y2="39" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f5dedd" />
              <stop offset="100%" stopColor="#fff9f6" />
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
      {/* Soft luminous pearl-blush glow radiating from inside basket */}
      <div
        className={`absolute -top-6 h-16 w-28 rounded-full transition-all duration-300 ${
          pulse ? 'scale-135 opacity-100' : count > 0 ? 'scale-110 opacity-90' : 'scale-100 opacity-70'
        }`}
        style={{
          background:
            'radial-gradient(closest-side, rgba(255, 246, 248, 0.96) 0%, rgba(247, 206, 212, 0.45) 55%, transparent 100%)',
        }}
      />

      {/* Tiny sparkle burst right above the rim when a heart lands */}
      {pulse && (
        <div className="pointer-events-none absolute -top-3 left-1/2 z-[4] -translate-x-1/2">
          <span className="basket-sparkle absolute -left-8 -top-2 h-2 w-2 rounded-full bg-white shadow-[0_0_8px_#f5ccd2]" />
          <span className="basket-sparkle absolute -top-5 left-0 h-2.5 w-2.5 rounded-full bg-[#fff7dc] shadow-[0_0_10px_#eed286]" />
          <span className="basket-sparkle absolute -top-1.5 left-7 h-2 w-2 rounded-full bg-[#f7c6c7] shadow-[0_0_8px_#d8929b]" />
        </div>
      )}

      {/* Keepsake basket assembly with hearts visibly nestled behind the glittering champagne rim */}
      <div className="relative h-[5.35rem] w-[7.5rem]">
        {/* Graceful arched champagne-gold & pearl-beaded handle */}
        <svg
          viewBox="0 0 124 80"
          className="absolute bottom-0 left-0 z-[1] h-[4.8rem] w-full overflow-visible"
        >
          <defs>
            <linearGradient id="luxeHandleGold" x1="22" y1="6" x2="102" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f3dfa6" />
              <stop offset="32%" stopColor="#fff7df" />
              <stop offset="68%" stopColor="#e2be6c" />
              <stop offset="100%" stopColor="#f5e1a8" />
            </linearGradient>
          </defs>
          <path
            d="M27 28C27 3 97 3 97 28"
            stroke="url(#luxeHandleGold)"
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M27 28C27 3 97 3 97 28"
            stroke="#fffdf7"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.82"
          />
          {/* Tiny delicate pearl beads crowning the handle arch */}
          {[
            [36, 15], [47, 10.5], [62, 8.8], [77, 10.5], [88, 15],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={idx === 2 ? 2.4 : 1.85}
              fill="#fffdf9"
              stroke="#e6cb88"
              strokeWidth="0.6"
            />
          ))}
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
                    ? 'drop-shadow(0 0 7px rgba(242, 200, 120, 0.94))'
                    : 'drop-shadow(0 3px 6px rgba(142, 102, 96, 0.34))',
                }}
                fill={isGold ? '#fff5da' : '#c58a8a'}
                stroke={isGold ? '#e2ceb0' : '#e6b2b6'}
                strokeWidth={isGold ? '1.35' : '0.9'}
              >
                <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
              </svg>
            );
          })}
        </div>

        {/* Couture blush-pearl quilted satin basket body with glittery champagne-gold rim */}
        <svg
          viewBox="0 0 124 80"
          className="absolute bottom-0 left-0 z-[3] h-[4.8rem] w-full drop-shadow-[0_14px_22px_rgba(164,116,120,0.24)]"
        >
          <defs>
            <linearGradient id="luxeSilkBody" x1="18" y1="22" x2="106" y2="74" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fffafa" />
              <stop offset="42%" stopColor="#fae0e3" />
              <stop offset="78%" stopColor="#ecc2c7" />
              <stop offset="100%" stopColor="#dcacb3" />
            </linearGradient>
            <linearGradient id="luxeRimGold" x1="10" y1="20" x2="114" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#edd392" />
              <stop offset="28%" stopColor="#fff8e0" />
              <stop offset="56%" stopColor="#e2be68" />
              <stop offset="82%" stopColor="#fff2c8" />
              <stop offset="100%" stopColor="#d4ab56" />
            </linearGradient>
            <linearGradient id="luxeMiniBow" x1="38" y1="24" x2="86" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fde6e9" />
              <stop offset="55%" stopColor="#e5afb7" />
              <stop offset="100%" stopColor="#c58a8a" />
            </linearGradient>
            <radialGradient id="luxePearlGem" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="62%" stopColor="#fdf2e4" />
              <stop offset="100%" stopColor="#e4c890" />
            </radialGradient>
            <clipPath id="luxeBasketClip">
              <path d="M16 26 H108 C108 49, 98 66, 80 71 C74 72.5, 50 72.5, 44 71 C26 66, 16 49, 16 26 Z" />
            </clipPath>
          </defs>

          {/* Soft rounded couture cradle silhouette */}
          <path
            d="M16 26 H108 C108 49, 98 66, 80 71 C74 72.5, 50 72.5, 44 71 C26 66, 16 49, 16 26 Z"
            fill="url(#luxeSilkBody)"
            stroke="#e9c8cd"
            strokeWidth="1"
          />

          {/* Delicate vertical satin pleats & pearl highlight sheen */}
          <g clipPath="url(#luxeBasketClip)" fill="none">
            <path d="M31 26 C31 48, 37 64, 43 72" stroke="rgba(255,255,255,0.65)" strokeWidth="2.4" />
            <path d="M33 26 C33 48, 39 64, 45 72" stroke="rgba(196,136,144,0.28)" strokeWidth="1" />
            <path d="M46 26 C46 50, 49 65, 52 72" stroke="rgba(255,255,255,0.72)" strokeWidth="2.8" />
            <path d="M48.5 26 C48.5 50, 51.5 65, 54.5 72" stroke="rgba(196,136,144,0.24)" strokeWidth="1" />
            <path d="M62 26 V73" stroke="rgba(255,255,255,0.58)" strokeWidth="2.6" />
            <path d="M78 26 C78 50, 75 65, 72 72" stroke="rgba(255,255,255,0.72)" strokeWidth="2.8" />
            <path d="M75.5 26 C75.5 50, 72.5 65, 69.5 72" stroke="rgba(196,136,144,0.24)" strokeWidth="1" />
            <path d="M93 26 C93 48, 87 64, 81 72" stroke="rgba(255,255,255,0.65)" strokeWidth="2.4" />
            <path d="M91 26 C91 48, 85 64, 79 72" stroke="rgba(196,136,144,0.28)" strokeWidth="1" />
            {/* Tiny subtle soft shadow tucked right beneath the rim */}
            <rect x="14" y="26" width="96" height="6" fill="rgba(166,112,118,0.16)" />
          </g>

          {/* Delicate shimmering champagne-gold base pedestal curve */}
          <path
            d="M42 71.2 Q62 74.2 82 71.2"
            stroke="url(#luxeRimGold)"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Gleaming glittery champagne-gold scalloped rim band */}
          <rect
            x="12"
            y="21"
            width="100"
            height="7.5"
            rx="3.75"
            fill="url(#luxeRimGold)"
            stroke="#fff7e2"
            strokeWidth="0.9"
          />
          {/* Subtle pearl-white trim dots glistening across the gold rim */}
          {[22, 34, 46, 78, 90, 102].map((dx) => (
            <circle key={dx} cx={dx} cy="24.75" r="1.2" fill="#fffdf8" opacity="0.92" />
          ))}

          {/* Tiny couture blush-satin bow crowned with a luminous pearl button */}
          <g transform="translate(62, 26)">
            <path d="M-2 2 C-9 9, -15 16, -18 22 L-10 20 L-7 25 C-5 17, -3 10, -1 2 Z" fill="#cf939b" />
            <path d="M2 2 C9 9, 15 16, 18 22 L10 20 L7 25 C5 17, 3 10, 1 2 Z" fill="#be7f88" />
            <path d="M0 0 C-8 -8, -20 -6, -19 2 C-18 8, -8 7, 0 1 Z" fill="url(#luxeMiniBow)" stroke="#fff4f5" strokeWidth="0.6" />
            <path d="M0 0 C8 -8, 20 -6, 19 2 C18 8, 8 7, 0 1 Z" fill="url(#luxeMiniBow)" stroke="#fff4f5" strokeWidth="0.6" />
            <circle cx="0" cy="1" r="4.2" fill="url(#luxePearlGem)" stroke="#e4c686" strokeWidth="0.8" />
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
        className="h-auto w-[96%] max-w-[36rem] overflow-visible drop-shadow-[0_8px_16px_rgba(142,102,96,0.18)]"
      >
        <defs>
          {/* Soft blush-pearl card top lip peeking behind ribbon */}
          <linearGradient id="sealCardLip" x1="320" y1="36" x2="320" y2="118" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f5e4df" />
          </linearGradient>

          {/* Silk blush-rose ribbon draped left & right wave */}
          <linearGradient id="drapeBlueLeft" x1="30" y1="90" x2="300" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f7c6c7" />
            <stop offset="28%" stopColor="#c58a8a" />
            <stop offset="60%" stopColor="#f7c6c7" />
            <stop offset="88%" stopColor="#e0b0b0" />
            <stop offset="100%" stopColor="#c58a8a" />
          </linearGradient>
          <linearGradient id="drapeBlueRight" x1="610" y1="90" x2="340" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f7c6c7" />
            <stop offset="28%" stopColor="#c58a8a" />
            <stop offset="60%" stopColor="#f7c6c7" />
            <stop offset="88%" stopColor="#e0b0b0" />
            <stop offset="100%" stopColor="#c58a8a" />
          </linearGradient>

          {/* Sculpted satin bow outer & inner folds */}
          <linearGradient id="bowOuterL" x1="230" y1="12" x2="308" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f8dfdd" />
            <stop offset="35%" stopColor="#e8b9b9" />
            <stop offset="78%" stopColor="#d9a4a4" />
            <stop offset="100%" stopColor="#c58a8a" />
          </linearGradient>
          <linearGradient id="bowOuterR" x1="410" y1="12" x2="332" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f8dfdd" />
            <stop offset="35%" stopColor="#e8b9b9" />
            <stop offset="78%" stopColor="#d9a4a4" />
            <stop offset="100%" stopColor="#c58a8a" />
          </linearGradient>
          <linearGradient id="bowInnerHollow" x1="260" y1="30" x2="260" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#b07476" />
            <stop offset="100%" stopColor="#cc9595" />
          </linearGradient>

          {/* Thick scalloped champagne rose-gold wax seal */}
          <radialGradient id="waxOuterGold" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#fcf9f4" />
            <stop offset="36%" stopColor="#e8d7b9" />
            <stop offset="72%" stopColor="#dcc6a4" />
            <stop offset="100%" stopColor="#bfa689" />
          </radialGradient>
          <radialGradient id="waxInnerGold" cx="42%" cy="36%" r="64%">
            <stop offset="0%" stopColor="#f5f0e6" />
            <stop offset="58%" stopColor="#e8d7b9" />
            <stop offset="100%" stopColor="#c9b193" />
          </radialGradient>

          <filter id="ribbonSoftShadow" x="-10%" y="-20%" width="120%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#c49d88" floodOpacity="0.22" />
          </filter>
          <filter id="waxDropShadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="3.5" stdDeviation="3.2" floodColor="#b5987c" floodOpacity="0.32" />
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
            stroke="#fff5ef"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.62"
            fill="none"
          />
          {/* Bottom shadowed silk fold edge */}
          <path
            d="M14 102C60 54 114 48 176 68c44 14 86 15 130 0"
            stroke="#dcc6a4"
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
            stroke="#fff5ef"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.62"
            fill="none"
          />
          <path
            d="M626 102C580 54 526 48 464 68c-44 14-86 15-130 0"
            stroke="#dcc6a4"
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
            stroke="#fff7f1"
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
            stroke="#fff7f1"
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
            stroke="#fcf9f4"
            strokeWidth="1.2"
          />
          {/* Raised rim highlight arc */}
          <path
            d="M-24 -9C-20 -20-7 -27 7 -24"
            stroke="#fcf9f4"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.78"
            fill="none"
          />
          {/* Recessed inner stamp well */}
          <circle
            r="22.5"
            fill="url(#waxInnerGold)"
            stroke="#bfa484"
            strokeWidth="1.4"
            opacity="0.96"
          />
          <circle
            r="20.6"
            fill="none"
            stroke="#fff5e0"
            strokeWidth="0.9"
            opacity="0.65"
          />
          {/* Embossed delicate heart outline in center */}
          <g transform="translate(0, 1.5)">
            <path
              d="M0 11.2s-10.2-6.5-12.8-12c-2.2-4.6.6-9.5 5.4-9.5 3 0 5.6 1.7 7.4 4.1 1.8-2.4 4.4-4.1 7.4-4.1 4.8 0 7.6 4.9 5.4 9.5-2.6 5.5-12.8 12-12.8 12Z"
              fill="none"
              stroke="#fcf9f4"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(0.7, 0.9)"
              opacity="0.82"
            />
            <path
              d="M0 11.2s-10.2-6.5-12.8-12c-2.2-4.6.6-9.5 5.4-9.5 3 0 5.6 1.7 7.4 4.1 1.8-2.4 4.4-4.1 7.4-4.1 4.8 0 7.6 4.9 5.4 9.5-2.6 5.5-12.8 12-12.8 12Z"
              fill="none"
              stroke="#a3876b"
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
      <span className="h-px flex-1 max-w-[18rem] bg-gradient-to-r from-transparent via-[#e2ceb0]/45 to-[#e2ceb0]/75" />
      <svg viewBox="0 0 44 26" className="h-6 w-10 shrink-0 text-[#c58a8a]" fill="none">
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
        <circle cx="22" cy="10.5" r="2.2" fill="#f3d6a4" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <span className="h-px flex-1 max-w-[18rem] bg-gradient-to-l from-transparent via-[#e2ceb0]/45 to-[#e2ceb0]/75" />
    </div>
  );
}

