import { useId } from 'react';
import { CornflowerBlossom } from './BotanicalArtwork.jsx';

/**
 * Sunlit European ivory Belgian linen backdrop with subtle woven texture,
 * gentle drapery shadows, and an airy out-of-focus cornflower sprig in
 * the upper-right corner mirroring the editorial flat-lay reference.
 */
export function LinenBackdrop() {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, '');
  const linenNoiseId = `linen-noise-${safeId}`;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Warm sunlit linen base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(110% 85% at 14% 8%, #f8f5ef 0%, #ede7dc 40%, #e1d9cb 78%, #d7cebf 100%)',
        }}
      />

      {/* Soft natural linen drape fold highlights & shadows */}
      <div
        className="absolute inset-0 opacity-75"
        style={{
          background: [
            'linear-gradient(118deg, transparent 8%, rgba(255,253,249,0.5) 22%, rgba(162,150,134,0.14) 34%, transparent 50%)',
            'linear-gradient(142deg, transparent 42%, rgba(255,252,246,0.38) 58%, rgba(154,142,126,0.16) 72%, transparent 88%)',
            'linear-gradient(64deg, transparent 15%, rgba(152,140,124,0.09) 35%, rgba(255,253,248,0.28) 52%, transparent 72%)',
          ].join(', '),
        }}
      />

      {/* Delicate woven linen fabric cross-hatch grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.26]" aria-hidden="true">
        <defs>
          <pattern
            id={`weave-${safeId}`}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <path d="M 0 4 L 8 4" stroke="#b9ad9b" strokeWidth="0.55" opacity="0.5" />
            <path d="M 4 0 L 4 8" stroke="#c8bda9" strokeWidth="0.5" opacity="0.4" />
            <path d="M 0 0 L 8 0" stroke="#fffdf9" strokeWidth="0.4" opacity="0.45" />
          </pattern>
          <filter id={linenNoiseId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.56  0 0 0 0 0.51  0 0 0 0 0.44  0 0 0 0.08 0"
            />
          </filter>
        </defs>
        <rect width="100%" height="100%" fill={`url(#weave-${safeId})`} />
        <rect width="100%" height="100%" filter={`url(#${linenNoiseId})`} />
      </svg>

      {/* Soft blurred fresh cornflower sprig resting in upper-right corner */}
      <div
        className="absolute -right-8 -top-6 h-48 w-48 opacity-65 sm:h-60 sm:w-60"
        style={{ filter: 'blur(2.4px)' }}
      >
        <svg viewBox="0 0 220 220" className="h-full w-full">
          <path
            d="M 220 -4 C 172 34, 136 74, 102 126 M 156 54 C 148 34, 134 22, 118 14 M 126 92 C 148 94, 168 92, 188 84"
            fill="none"
            stroke="#8a8668"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          <CornflowerBlossom cx={116} cy={18} radius={20} rotation={-18} seed={301} petalCount={14} />
          <CornflowerBlossom cx={182} cy={82} radius={22} rotation={32} seed={317} petalCount={15} />
          <CornflowerBlossom cx={104} cy={126} radius={18} rotation={-42} seed={331} petalCount={14} />
        </svg>
      </div>
    </div>
  );
}
