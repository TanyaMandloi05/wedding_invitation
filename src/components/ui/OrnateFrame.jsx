/**
 * Ornate European vintage double-line frame with delicate corner & side
 * baroque scrollwork flourishes inspired directly by the user's reference.
 */
function VintageCorner({ corner = 'top-left', className = '' }) {
  const transforms = {
    'top-left': undefined,
    'top-right': 'translate(140, 0) scale(-1, 1)',
    'bottom-left': 'translate(0, 140) scale(1, -1)',
    'bottom-right': 'translate(140, 140) scale(-1, -1)',
  };

  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <g
        transform={transforms[corner]}
        fill="none"
        stroke="#46576a"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      >
        <path d="M 10 10 L 10 108 C 10 120, 20 124, 26 116 C 32 108, 26 98, 19 100" strokeWidth="1.4" />
        <path d="M 10 10 L 108 10 C 120 10, 124 20, 116 26 C 108 32, 98 26, 100 19" strokeWidth="1.4" />
        <path d="M 18 18 C 48 18, 72 30, 88 52 C 98 66, 92 80, 80 82 C 70 84, 64 74, 70 66" strokeWidth="1.6" />
        <path d="M 18 18 C 18 48, 30 72, 52 88 C 66 98, 80 92, 82 80" strokeWidth="1.6" />
        <path d="M 32 32 C 52 32, 68 42, 76 56 C 60 54, 48 46, 32 32 Z" fill="rgba(70,87,106,0.16)" strokeWidth="1" />
        <path d="M 32 32 C 32 52, 42 68, 56 76 C 54 60, 46 48, 32 32 Z" fill="rgba(70,87,106,0.16)" strokeWidth="1" />
        <path d="M 19 64 C 30 56, 42 58, 48 66 C 39 74, 28 74, 19 64 Z" fill="rgba(70,87,106,0.12)" strokeWidth="0.9" />
        <path d="M 64 19 C 56 30, 58 42, 66 48 C 74 39, 74 28, 64 19 Z" fill="rgba(70,87,106,0.12)" strokeWidth="0.9" />
        <circle cx="24" cy="24" r="2.6" fill="#46576a" stroke="none" opacity="0.7" />
      </g>
    </svg>
  );
}

function SideCrest({ side = 'left', className = '' }) {
  return (
    <svg
      viewBox="0 0 36 100"
      className={className}
      style={side === 'right' ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#46576a"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.65"
      >
        <path d="M 6 12 C 20 24, 20 36, 8 44 C 22 46, 30 48, 32 50 C 30 52, 22 54, 8 56 C 20 64, 20 76, 6 88" strokeWidth="1.3" />
        <path d="M 10 30 C 20 28, 26 32, 22 38" strokeWidth="1.1" />
        <path d="M 10 70 C 20 72, 26 68, 22 62" strokeWidth="1.1" />
        <circle cx="14" cy="50" r="2.4" fill="#46576a" stroke="none" opacity="0.7" />
      </g>
    </svg>
  );
}

export function OrnateFrame({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-3 z-0 sm:inset-4 ${className}`} aria-hidden="true">
      {/* Crisp outer double vintage hairline frame */}
      <div className="absolute inset-0 border border-[#46576a]/55" />
      <div className="absolute inset-[5px] border border-[#46576a]/30" />
      <div className="absolute inset-[9px] border border-white/45" />

      {/* Four ornate baroque corners */}
      <VintageCorner corner="top-left" className="absolute -left-[2px] -top-[2px] w-20 sm:w-24" />
      <VintageCorner corner="top-right" className="absolute -right-[2px] -top-[2px] w-20 sm:w-24" />
      <VintageCorner corner="bottom-left" className="absolute -bottom-[2px] -left-[2px] w-20 sm:w-24" />
      <VintageCorner corner="bottom-right" className="absolute -bottom-[2px] -right-[2px] w-20 sm:w-24" />

      {/* Delicate mid-side antique filigree crests */}
      <SideCrest side="left" className="absolute -left-[6px] top-1/2 h-24 w-9 -translate-y-1/2" />
      <SideCrest side="right" className="absolute -right-[6px] top-1/2 h-24 w-9 -translate-y-1/2" />
    </div>
  );
}
