/**
 * Delicate translucent floating petals layered softly over AtmosphericCanvas.
 */
const PETALS = [
  { left: '8%', size: 15, duration: '21s', delay: '-2s', sway: '42px', spin: '190deg', opacity: 0.44, color: '#eef4fa', blur: '0px' },
  { left: '20%', size: 11, duration: '26s', delay: '-11s', sway: '-28px', spin: '-160deg', opacity: 0.32, color: '#dce8f4', blur: '1px' },
  { left: '74%', size: 14, duration: '23s', delay: '-7s', sway: '-36px', spin: '210deg', opacity: 0.38, color: '#f3ede3', blur: '0.4px' },
  { left: '86%', size: 17, duration: '20s', delay: '-13s', sway: '34px', spin: '-185deg', opacity: 0.42, color: '#e6eff8', blur: '0px' },
  { left: '93%', size: 10, duration: '25s', delay: '-4s', sway: '-24px', spin: '140deg', opacity: 0.3, color: '#f5efe5', blur: '1.2px' },
];

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <svg
          key={idx}
          viewBox="0 0 28 28"
          className="petal-drift absolute -top-8"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
            filter: petal.blur !== '0px' ? `blur(${petal.blur})` : undefined,
            '--petal-sway': petal.sway,
            '--petal-spin': petal.spin,
            '--petal-opacity': petal.opacity,
          }}
        >
          <path
            d="M 14 2 C 21 8, 22 18, 14 26 C 6 18, 7 8, 14 2 Z"
            fill={petal.color}
          />
        </svg>
      ))}
    </div>
  );
}
