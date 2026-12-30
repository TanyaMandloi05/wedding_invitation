import { useId } from 'react';
import { CardBotanicalGarlands } from './BotanicalArtwork.jsx';

/**
 * European scalloped-arch die-cut card silhouette (viewBox 0 0 600 800)
 * Closely mirrors the arched crest, graceful shoulders, and four crisp
 * stepped corners of the reference wedding invitation card.
 */
const OUTER_CARD_PATH = [
  'M 300 18',
  'C 368 18, 412 46, 444 76',
  'C 464 74, 490 74, 514 78',
  'C 526 112, 548 134, 582 146',
  'L 582 654',
  'C 548 666, 526 688, 514 722',
  'C 490 726, 464 726, 444 724',
  'C 412 754, 368 782, 300 782',
  'C 232 782, 188 754, 156 724',
  'C 136 726, 110 726, 86 722',
  'C 74 688, 52 666, 18 654',
  'L 18 146',
  'C 52 134, 74 112, 86 78',
  'C 110 74, 136 74, 156 76',
  'C 188 46, 232 18, 300 18',
  'Z',
].join(' ');

const INNER_BORDER_PATH = [
  'M 300 40',
  'C 360 40, 400 66, 434 98',
  'C 454 96, 478 96, 498 98',
  'C 510 128, 530 148, 560 160',
  'L 560 640',
  'C 530 652, 510 672, 498 702',
  'C 478 704, 454 704, 434 702',
  'C 400 734, 360 760, 300 760',
  'C 240 760, 200 734, 166 702',
  'C 146 704, 122 704, 102 702',
  'C 90 672, 70 652, 40 640',
  'L 40 160',
  'C 70 148, 90 128, 102 98',
  'C 122 96, 146 96, 166 98',
  'C 200 66, 240 40, 300 40',
  'Z',
].join(' ');

export function ScallopedCard({
  children,
  className = '',
  showBotanicals = true,
  ribbonSlot = null,
}) {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, '');
  const clipId = `scalloped-clip-${safeId}`;
  const paperGradId = `paper-grad-${safeId}`;
  const paperGrainId = `paper-grain-${safeId}`;
  const bevelGradId = `bevel-grad-${safeId}`;

  return (
    <div
      className={`relative aspect-[3/4] w-full select-none ${className}`}
      style={{
        filter:
          'drop-shadow(18px 26px 32px rgba(68, 58, 48, 0.24)) drop-shadow(4px 7px 11px rgba(68, 58, 48, 0.14))',
      }}
    >
      <svg
        viewBox="0 0 600 800"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={OUTER_CARD_PATH} />
          </clipPath>

          <linearGradient id={paperGradId} x1="12%" y1="6%" x2="90%" y2="96%">
            <stop offset="0%" stopColor="#faf7f1" />
            <stop offset="48%" stopColor="#f4efe5" />
            <stop offset="100%" stopColor="#ebe3d5" />
          </linearGradient>

          <linearGradient id={bevelGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffdf9" stopOpacity="0.96" />
            <stop offset="48%" stopColor="#eee6d8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#c8bca9" stopOpacity="0.78" />
          </linearGradient>

          <filter id={paperGrainId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.92"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.56  0 0 0 0 0.50  0 0 0 0 0.42  0 0 0 0.055 0"
            />
          </filter>
        </defs>

        {/* Thick cotton cardstock 3D edge backing */}
        <path d={OUTER_CARD_PATH} transform="translate(2.8, 3.6)" fill="#d5cbbd" />
        <path d={OUTER_CARD_PATH} transform="translate(1.3, 1.7)" fill="#eae2d5" />

        {/* Clipped interior cotton cardstock + embossed florals */}
        <g clipPath={`url(#${clipId})`}>
          <rect x="0" y="0" width="600" height="800" fill={`url(#${paperGradId})`} />

          {/* Fine cotton rag paper fiber texture */}
          <rect
            x="0"
            y="0"
            width="600"
            height="800"
            filter={`url(#${paperGrainId})`}
          />

          {/* Delicate debossed inner hairline border */}
          <path
            d={INNER_BORDER_PATH}
            transform="translate(0.9, 1.1)"
            fill="none"
            stroke="rgba(255, 253, 249, 0.9)"
            strokeWidth="1.6"
          />
          <path
            d={INNER_BORDER_PATH}
            fill="none"
            stroke="rgba(128, 114, 98, 0.25)"
            strokeWidth="1.4"
          />

          {/* Raised bas-relief dusty-blue cornflower corner garlands */}
          {showBotanicals && <CardBotanicalGarlands />}

          {/* Delicate light sheen across cardstock */}
          <rect
            x="0"
            y="0"
            width="600"
            height="800"
            fill={`url(#${bevelGradId})`}
            opacity="0.14"
          />
        </g>

        {/* Outer die-cut edge bevel highlight */}
        <path
          d={OUTER_CARD_PATH}
          fill="none"
          stroke={`url(#${bevelGradId})`}
          strokeWidth="2.4"
        />
      </svg>

      {/* Typography / cover content slot */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center">
        {children}
      </div>

      {/* Optional interactive ribbon wrap slot anchored cleanly to the card */}
      {ribbonSlot}
    </div>
  );
}
