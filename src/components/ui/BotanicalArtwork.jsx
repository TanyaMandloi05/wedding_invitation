/**
 * Simple, delicate, minimalist European fine-art botanical illustrations.
 * Uses graceful curved stems, soft translucent dusty-blue watercolor petals,
 * slender leaves, and whisper-fine ink accents for an airy luxury feel.
 */

function WatercolorBloom({ cx, cy, scale = 1, rotate = 0, opacity = 0.88 }) {
  return (
    <g
      transform={`translate(${cx}, ${cy}) rotate(${rotate}) scale(${scale})`}
      opacity={opacity}
    >
      {/* 5 soft rounded translucent watercolor petals */}
      {[0, 72, 144, 216, 288].map((deg, idx) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path
            d="M 0 -2 C -11 -10, -14 -26, 0 -30 C 14 -26, 11 -10, 0 -2 Z"
            fill={idx % 2 === 0 ? 'rgba(224, 170, 172, 0.54)' : 'rgba(240, 200, 198, 0.48)'}
            stroke="rgba(168, 108, 112, 0.36)"
            strokeWidth="0.7"
          />
          <path
            d="M 0 -5 C -2 -12, -2 -19, 0 -24"
            fill="none"
            stroke="rgba(255, 250, 245, 0.56)"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* Delicate champagne-gold inner stamens */}
      {[36, 108, 180, 252, 324].map((deg) => (
        <g key={`st-${deg}`} transform={`rotate(${deg})`}>
          <line x1="0" y1="0" x2="0" y2="-9" stroke="rgba(176, 132, 82, 0.52)" strokeWidth="0.6" />
          <circle cx="0" cy="-9.5" r="1.2" fill="rgba(245, 218, 162, 0.95)" />
        </g>
      ))}
      <circle cx="0" cy="0" r="3.6" fill="rgba(228, 190, 132, 0.9)" />
    </g>
  );
}

/**
 * Minimal graceful curved botanical sprig with soft watercolor blooms,
 * slender leaves, and tiny pearl buds.
 */
export function DelicateFloralSprig({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 260 280"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* Graceful arching rose-gold fine stems */}
      <g fill="none" stroke="rgba(168, 120, 96, 0.44)" strokeLinecap="round">
        <path d="M 18 264 C 28 192, 62 126, 124 72 C 164 38, 206 20, 238 14" strokeWidth="1.3" />
        <path d="M 52 178 C 82 152, 118 144, 154 148" strokeWidth="1" />
        <path d="M 96 106 C 84 74, 86 44, 100 18" strokeWidth="0.95" />
        <path d="M 142 62 C 168 62, 194 72, 214 90" strokeWidth="0.95" />
      </g>

      {/* Delicate blush-champagne leaves */}
      <g fill="rgba(226, 196, 168, 0.34)" stroke="rgba(166, 122, 92, 0.38)" strokeWidth="0.7">
        <path d="M 38 214 C 16 196, 10 172, 20 156 C 34 174, 42 194, 38 214 Z" />
        <path d="M 46 194 C 66 190, 84 198, 94 214 C 74 214, 56 206, 46 194 Z" />
        <path d="M 76 156 C 54 134, 52 110, 62 94 C 76 112, 82 134, 76 156 Z" />
        <path d="M 110 148 C 122 126, 142 118, 160 124 C 144 138, 126 146, 110 148 Z" />
        <path d="M 164 56 C 176 34, 196 26, 214 30 C 198 46, 182 54, 164 56 Z" />
      </g>

      {/* Airy translucent watercolor blooms */}
      <WatercolorBloom cx={124} cy={72} scale={1.18} rotate={14} opacity={0.86} />
      <WatercolorBloom cx={160} cy={148} scale={0.78} rotate={42} opacity={0.78} />
      <WatercolorBloom cx={216} cy={92} scale={0.62} rotate={-22} opacity={0.72} />

      {/* Tiny pearl-blush buds */}
      <g>
        <ellipse cx="101" cy="18" rx="4.5" ry="7" transform="rotate(14 101 18)" fill="rgba(240, 202, 200, 0.7)" stroke="rgba(168,112,114,0.36)" strokeWidth="0.6" />
        <ellipse cx="238" cy="14" rx="4" ry="6.5" transform="rotate(64 238 14)" fill="rgba(246, 218, 184, 0.72)" stroke="rgba(176,132,82,0.36)" strokeWidth="0.6" />
      </g>
    </svg>
  );
}

/**
 * Simple minimalist single bloom export for subtle accents.
 */
export function CornflowerBlossom({
  cx,
  cy,
  radius = 40,
  rotation = 0,
  opacity = 0.8,
}) {
  return (
    <WatercolorBloom
      cx={cx}
      cy={cy}
      scale={radius / 32}
      rotate={rotation}
      opacity={opacity}
    />
  );
}
