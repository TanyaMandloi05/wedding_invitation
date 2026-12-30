/**
 * Blind-embossed European damask scrollwork & botanical relief ornaments.
 * Rendered with dual-layer directional embossing (upper-left crisp highlight
 * + lower-right soft shadow) to mimic deep letterpress cotton stationery.
 */

function EmbossedScroll({ d, strokeWidth = 2.4, opacity = 1 }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={opacity}>
      {/* Lower-right recessed/cast shadow */}
      <path
        d={d}
        transform="translate(1.8, 2.2)"
        stroke="rgba(126, 114, 98, 0.34)"
        strokeWidth={strokeWidth * 1.15}
      />
      {/* Mid ivory raised body */}
      <path d={d} stroke="#ede7dc" strokeWidth={strokeWidth} />
      {/* Upper-left sunlit highlight ridge */}
      <path
        d={d}
        transform="translate(-1.1, -1.2)"
        stroke="rgba(255, 254, 250, 0.96)"
        strokeWidth={strokeWidth * 0.56}
      />
    </g>
  );
}

function EmbossedPetal({ d, opacity = 1 }) {
  return (
    <g opacity={opacity}>
      <path
        d={d}
        transform="translate(2, 2.5)"
        fill="rgba(126, 114, 98, 0.28)"
      />
      <path
        d={d}
        fill="#f0ebe2"
        stroke="rgba(255, 254, 251, 0.9)"
        strokeWidth="1"
      />
    </g>
  );
}

/**
 * Symmetrical embossed damask panel for the left or right vertical outer door.
 * Mirrors seamlessly across the center seam when side="right".
 */
export function OuterDoorEmbossing({ side = 'left', className = '' }) {
  const isRight = side === 'right';

  return (
    <svg
      viewBox="0 0 260 800"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <g transform={isRight ? 'translate(260, 0) scale(-1, 1)' : undefined}>
        {/* Fine vertical inner hairline rule framing the seam */}
        <line
          x1="242"
          y1="26"
          x2="242"
          y2="774"
          stroke="rgba(138, 126, 110, 0.22)"
          strokeWidth="1"
        />
        <line
          x1="236"
          y1="32"
          x2="236"
          y2="768"
          stroke="rgba(255, 254, 250, 0.72)"
          strokeWidth="1"
        />

        {/* Upper ornate European floral arch */}
        <EmbossedScroll
          d="M 244 260 C 206 248, 178 214, 166 168 C 154 122, 130 92, 86 82 C 52 74, 34 94, 36 122 C 38 148, 62 162, 84 152 C 102 144, 108 124, 96 112"
          strokeWidth={3.2}
        />
        <EmbossedScroll
          d="M 224 224 C 198 184, 198 140, 218 98 C 232 68, 216 42, 188 46 C 168 49, 158 70, 170 84"
          strokeWidth={2.5}
        />
        <EmbossedScroll
          d="M 164 176 C 132 184, 102 204, 88 238 C 76 266, 94 294, 122 288 C 142 284, 150 264, 138 250"
          strokeWidth={2.4}
        />
        <EmbossedPetal d="M 186 154 C 170 132, 166 110, 178 96 C 192 114, 196 134, 186 154 Z" />
        <EmbossedPetal d="M 142 132 C 118 118, 96 116, 84 128 C 104 142, 124 144, 142 132 Z" />
        <EmbossedPetal d="M 196 202 C 174 202, 154 214, 146 232 C 168 230, 188 220, 196 202 Z" />
        <EmbossedPetal d="M 62 194 C 46 174, 48 150, 64 140 C 72 160, 72 178, 62 194 Z" />

        {/* Central medallion half-crest meeting the seam */}
        <EmbossedScroll
          d="M 244 290 C 192 296, 154 334, 148 398 C 154 462, 192 500, 244 506"
          strokeWidth={3.6}
        />
        <EmbossedScroll
          d="M 244 316 C 204 322, 178 352, 174 398 C 178 444, 204 474, 244 480"
          strokeWidth={2.2}
        />
        <EmbossedScroll
          d="M 148 398 C 108 392, 74 366, 54 326 C 42 302, 58 276, 82 284"
          strokeWidth={2.6}
        />
        <EmbossedScroll
          d="M 148 398 C 108 404, 74 430, 54 470 C 42 494, 58 520, 82 512"
          strokeWidth={2.6}
        />
        <EmbossedScroll
          d="M 122 398 C 94 378, 66 376, 42 398 C 66 420, 94 418, 122 398 Z"
          strokeWidth={2.2}
        />
        <EmbossedPetal d="M 124 398 C 102 384, 76 382, 56 398 C 76 414, 102 412, 124 398 Z" />
        <EmbossedPetal d="M 222 362 C 198 352, 184 362, 186 380 C 204 384, 218 378, 222 362 Z" />
        <EmbossedPetal d="M 222 434 C 198 444, 184 434, 186 416 C 204 412, 218 418, 222 434 Z" />

        {/* Small embossed bead clusters */}
        {[
          [116, 174],
          [104, 190],
          [124, 344],
          [124, 452],
          [160, 294],
          [160, 502],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx + 1.5} cy={cy + 1.8} r="4.5" fill="rgba(126,114,98,0.28)" />
            <circle cx={cx} cy={cy} r="4.5" fill="#f0ebe2" />
            <circle cx={cx - 1.1} cy={cy - 1.1} r="2.2" fill="rgba(255,254,250,0.9)" />
          </g>
        ))}

        {/* Lower mirrored ornate European floral arch */}
        <EmbossedScroll
          d="M 244 536 C 206 548, 178 582, 166 628 C 154 674, 130 704, 86 714 C 52 722, 34 702, 36 674 C 38 648, 62 634, 84 644 C 102 652, 108 672, 96 684"
          strokeWidth={3.2}
        />
        <EmbossedScroll
          d="M 224 572 C 198 612, 198 656, 218 698 C 232 728, 216 754, 188 750 C 168 747, 158 726, 170 712"
          strokeWidth={2.5}
        />
        <EmbossedScroll
          d="M 164 620 C 132 612, 102 592, 88 558 C 76 530, 94 502, 122 508 C 142 512, 150 532, 138 546"
          strokeWidth={2.4}
        />
        <EmbossedPetal d="M 186 642 C 170 664, 166 686, 178 700 C 192 682, 196 662, 186 642 Z" />
        <EmbossedPetal d="M 142 664 C 118 678, 96 680, 84 668 C 104 654, 124 652, 142 664 Z" />
        <EmbossedPetal d="M 196 594 C 174 594, 154 582, 146 564 C 168 566, 188 576, 196 594 Z" />
        <EmbossedPetal d="M 62 602 C 46 622, 48 646, 64 656 C 72 636, 72 618, 62 602 Z" />

        {/* Delicate outer framing edge scrollwork */}
        <EmbossedScroll
          d="M 28 32 L 28 768"
          strokeWidth={1.6}
          opacity={0.75}
        />
        <EmbossedScroll
          d="M 18 24 L 18 776"
          strokeWidth={1}
          opacity={0.5}
        />
      </g>
    </svg>
  );
}

/**
 * Embossed scalloped inner flap artwork for the top or bottom pocketfold flap.
 */
export function InnerFlapEmbossing({ position = 'top', className = '' }) {
  const isBottom = position === 'bottom';

  return (
    <svg
      viewBox="0 0 500 260"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <g transform={isBottom ? 'translate(0, 260) scale(1, -1)' : undefined}>
        {/* Horizontal embossed hairline rule */}
        <EmbossedScroll d="M 24 236 L 476 236" strokeWidth={1.5} opacity={0.85} />
        <EmbossedScroll d="M 38 224 L 462 224" strokeWidth={0.9} opacity={0.55} />

        {/* Central symmetrical botanical fan */}
        <EmbossedScroll
          d="M 250 198 C 218 190, 196 164, 184 128 C 170 86, 134 64, 96 76 C 68 85, 58 112, 74 130 C 86 144, 108 142, 112 124"
          strokeWidth={2.8}
        />
        <EmbossedScroll
          d="M 250 198 C 282 190, 304 164, 316 128 C 330 86, 366 64, 404 76 C 432 85, 442 112, 426 130 C 414 144, 392 142, 388 124"
          strokeWidth={2.8}
        />
        <EmbossedScroll
          d="M 250 202 C 234 156, 224 114, 250 68 C 276 114, 266 156, 250 202 Z"
          strokeWidth={2.6}
        />
        <EmbossedPetal d="M 250 176 C 236 148, 234 118, 250 92 C 266 118, 264 148, 250 176 Z" />
        <EmbossedPetal d="M 218 172 C 192 152, 182 126, 188 102 C 210 118, 220 144, 218 172 Z" />
        <EmbossedPetal d="M 282 172 C 308 152, 318 126, 312 102 C 290 118, 280 144, 282 172 Z" />
        <EmbossedScroll
          d="M 186 164 C 148 168, 120 186, 98 206"
          strokeWidth={2.1}
        />
        <EmbossedScroll
          d="M 314 164 C 352 168, 380 186, 402 206"
          strokeWidth={2.1}
        />

        {/* Delicate center medallion dot */}
        <circle cx="251.5" cy="204.5" r="7" fill="rgba(126,114,98,0.28)" />
        <circle cx="250" cy="203" r="7" fill="#f0ebe2" />
        <circle cx="248.5" cy="201.5" r="3.4" fill="rgba(255,254,250,0.95)" />

        {/* Corner vine flourishes */}
        <EmbossedScroll
          d="M 34 42 C 58 64, 72 94, 62 128 M 466 42 C 442 64, 428 94, 438 128"
          strokeWidth={2}
          opacity={0.78}
        />
      </g>
    </svg>
  );
}

/**
 * White translucent baroque scrollwork flourish anchored in each of the
 * four corners of the revealed interior watercolor cover.
 */
export function CornerFiligree({ corner = 'top-left', className = '' }) {
  const transforms = {
    'top-left': undefined,
    'top-right': 'translate(180, 0) scale(-1, 1)',
    'bottom-left': 'translate(0, 180) scale(1, -1)',
    'bottom-right': 'translate(180, 180) scale(-1, -1)',
  };

  return (
    <svg viewBox="0 0 180 180" className={className} aria-hidden="true">
      <g
        transform={transforms[corner]}
        fill="none"
        stroke="rgba(255, 253, 249, 0.78)"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M 14 14 L 14 134 C 14 150, 26 154, 34 144 C 42 134, 36 120, 26 122"
          strokeWidth="1.7"
        />
        <path
          d="M 14 14 L 134 14 C 150 14, 154 26, 144 34 C 134 42, 120 36, 122 26"
          strokeWidth="1.7"
        />
        <path
          d="M 22 22 C 62 24, 92 40, 112 66 C 124 82, 118 102, 102 104 C 88 106, 80 94, 88 84"
          strokeWidth="2.1"
        />
        <path
          d="M 22 22 C 24 62, 40 92, 66 112 C 82 124, 102 118, 104 102"
          strokeWidth="2.1"
        />
        <path
          d="M 42 42 C 66 42, 86 52, 98 68 C 78 66, 62 58, 42 42 Z"
          fill="rgba(255, 253, 249, 0.28)"
          strokeWidth="1.1"
        />
        <path
          d="M 42 42 C 42 66, 52 86, 68 98 C 66 78, 58 62, 42 42 Z"
          fill="rgba(255, 253, 249, 0.28)"
          strokeWidth="1.1"
        />
        <path
          d="M 24 82 C 38 72, 54 74, 62 86 C 50 96, 36 96, 24 82 Z"
          fill="rgba(255, 253, 249, 0.2)"
          strokeWidth="1"
        />
        <path
          d="M 82 24 C 72 38, 74 54, 86 62 C 96 50, 96 36, 82 24 Z"
          fill="rgba(255, 253, 249, 0.2)"
          strokeWidth="1"
        />
        <circle cx="32" cy="32" r="3" fill="rgba(255, 253, 249, 0.65)" stroke="none" />
        <circle cx="72" cy="72" r="2.2" fill="rgba(255, 253, 249, 0.55)" stroke="none" />
      </g>
    </svg>
  );
}
