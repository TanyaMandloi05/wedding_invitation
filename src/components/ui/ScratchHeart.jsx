import { useCallback, useEffect, useId, useRef, useState } from 'react';

const CANVAS_W = 320;
const CANVAS_H = 300;
const PARTICLE_PAD = 110;
const P_CANVAS_W = CANVAS_W + PARTICLE_PAD * 2;
const P_CANVAS_H = CANVAS_H + PARTICLE_PAD * 2;
const BRUSH_RADIUS = 26;
const MAX_PARTICLES = 135;

// Fast O(1) reveal tracking grid (zero getImageData stalls!)
const GRID_COLS = 20;
const GRID_ROWS = 18;

/**
 * Mathematically exact, C1/G1 smooth, 100% symmetrical heart contour
 * centered precisely around x = 160 inside 320 x 300.
 */
function traceHeartPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(160, 272);
  ctx.bezierCurveTo(150, 264, 34, 190, 34, 110);
  ctx.bezierCurveTo(34, 52, 83, 25, 122, 38);
  ctx.bezierCurveTo(143, 45, 154, 62, 160, 82);
  ctx.bezierCurveTo(166, 62, 177, 45, 198, 38);
  ctx.bezierCurveTo(237, 25, 286, 52, 286, 110);
  ctx.bezierCurveTo(286, 190, 170, 264, 160, 272);
  ctx.closePath();
}

const HEART_SVG_PATH =
  'M 160 272 C 150 264, 34 190, 34 110 C 34 52, 83 25, 122 38 C 143 45, 154 62, 160 82 C 166 62, 177 45, 198 38 C 237 25, 286 52, 286 110 C 286 190, 170 264, 160 272 Z';

const SPARKLE_RING = [
  { left: '-4%', top: '26%', size: 11, delay: '0s' },
  { left: '98%', top: '24%', size: 12, delay: '0.8s' },
  { left: '8%', top: '76%', size: 9, delay: '1.5s' },
  { left: '90%', top: '74%', size: 10, delay: '2.1s' },
  { left: '50%', top: '0%', size: 8, delay: '1.1s' },
];

const REVEAL_BURST = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.14;
  const dist = 92 + (i % 5) * 26;
  return {
    id: i,
    dx: `${Math.round(Math.cos(angle) * dist)}px`,
    dy: `${Math.round(Math.sin(angle) * dist - 16)}px`,
    size: 5 + (i % 4) * 2.5,
    color:
      i % 4 === 0
        ? '#ffffff'
        : i % 4 === 1
          ? '#fcdce1'
          : i % 4 === 2
            ? '#e7b0b8'
            : '#f5ccd2',
    delay: `${(i % 6) * 0.035}s`,
  };
});

/**
 * Draws a crisp 4-point star sparkle at (x, y).
 */
function drawFourPointStar(ctx, x, y, size, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.16, -size * 0.16, size, 0);
  ctx.quadraticCurveTo(size * 0.16, size * 0.16, 0, size);
  ctx.quadraticCurveTo(-size * 0.16, size * 0.16, -size, 0);
  ctx.quadraticCurveTo(-size * 0.16, -size * 0.16, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Pre-builds a feathered circular eraser stamp once so scratching never
 * allocates radial gradients inside pointer move events (ultra-smooth 60fps).
 */
function createBrushStamp(radius) {
  const size = radius * 2;
  const stamp = document.createElement('canvas');
  stamp.width = size;
  stamp.height = size;
  const sCtx = stamp.getContext('2d');
  if (!sCtx) return stamp;

  const grad = sCtx.createRadialGradient(radius, radius, radius * 0.36, radius, radius, radius);
  grad.addColorStop(0, 'rgba(0,0,0,1)');
  grad.addColorStop(0.75, 'rgba(0,0,0,0.95)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, size, size);
  return stamp;
}

/**
 * Builds the O(1) inside-heart cell mask for instant reveal-progress checks.
 */
function buildHeartCellMask() {
  const probe = document.createElement('canvas');
  probe.width = CANVAS_W;
  probe.height = CANVAS_H;
  const pCtx = probe.getContext('2d');
  const mask = new Uint8Array(GRID_COLS * GRID_ROWS);
  let total = 0;

  if (!pCtx) return { mask, total: 1 };
  traceHeartPath(pCtx);

  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const x = ((col + 0.5) / GRID_COLS) * CANVAS_W;
      const y = ((row + 0.5) / GRID_ROWS) * CANVAS_H;
      if (pCtx.isPointInPath(x, y)) {
        mask[row * GRID_COLS + col] = 1;
        total++;
      }
    }
  }
  return { mask, total: Math.max(1, total) };
}

/**
 * Realistic metallic silver-blue fine glitter foil painted at Retina resolution.
 */
function paintSilverBlueGlitter(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = CANVAS_W * dpr;
  canvas.height = CANVAS_H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.save();
  traceHeartPath(ctx);
  ctx.clip();

  const baseGrad = ctx.createRadialGradient(
    CANVAS_W * 0.36,
    CANVAS_H * 0.28,
    14,
    CANVAS_W * 0.5,
    CANVAS_H * 0.5,
    CANVAS_W * 0.54
  );
  baseGrad.addColorStop(0, '#ffffff');
  baseGrad.addColorStop(0.24, '#fde3e7');
  baseGrad.addColorStop(0.56, '#ebb4bd');
  baseGrad.addColorStop(0.82, '#d5939e');
  baseGrad.addColorStop(1, '#ba7682');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  const foilSheen = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
  foilSheen.addColorStop(0, 'rgba(255, 255, 255, 0.44)');
  foilSheen.addColorStop(0.32, 'rgba(252, 224, 230, 0.22)');
  foilSheen.addColorStop(0.5, 'rgba(255, 252, 253, 0.48)');
  foilSheen.addColorStop(0.75, 'rgba(208, 148, 158, 0.18)');
  foilSheen.addColorStop(1, 'rgba(182, 118, 130, 0.30)');
  ctx.fillStyle = foilSheen;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  let seed = 8831;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const glitterColors = [
    '#ffffff',
    '#fce4e8',
    '#f6cfd6',
    '#eab7c0',
    '#f9edf0',
    '#d99aa5',
    '#cf8b97',
  ];

  for (let i = 0; i < 1850; i++) {
    const x = rand() * CANVAS_W;
    const y = rand() * CANVAS_H;
    const r = 0.4 + rand() * 1.15;
    ctx.globalAlpha = 0.22 + rand() * 0.72;
    ctx.fillStyle = glitterColors[Math.floor(rand() * glitterColors.length)];
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 220; i++) {
    const x = rand() * CANVAS_W;
    const y = rand() * CANVAS_H;
    const s = 1.1 + rand() * 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rand() * Math.PI);
    ctx.globalAlpha = 0.4 + rand() * 0.58;
    ctx.fillStyle = rand() > 0.22 ? '#ffffff' : '#f7cfd5';
    ctx.fillRect(-s / 2, -s / 2, s, s * 0.72);
    ctx.restore();
  }

  for (let i = 0; i < 16; i++) {
    const x = 52 + rand() * (CANVAS_W - 104);
    const y = 52 + rand() * (CANVAS_H - 110);
    const s = 3.2 + rand() * 4.4;
    ctx.globalAlpha = 0.72 + rand() * 0.26;
    ctx.fillStyle = '#ffffff';
    drawFourPointStar(ctx, x, y, s, rand() * 0.4);
  }

  ctx.globalAlpha = 1;

  ctx.lineWidth = 9;
  const rimGrad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
  rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.56)');
  rimGrad.addColorStop(0.55, 'rgba(240, 198, 206, 0.18)');
  rimGrad.addColorStop(1, 'rgba(182, 118, 130, 0.30)');
  ctx.strokeStyle = rimGrad;
  traceHeartPath(ctx);
  ctx.stroke();

  ctx.restore();
}

/**
 * Buttery-smooth, lag-free symmetrical silver-blue glitter scratch heart with
 * magical breeze-carried scattering star sparkles.
 */
export function ScratchHeart({ dayMonth, year, onRevealedChange }) {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, '');
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const brushRef = useRef(null);
  const rectRef = useRef(null);
  const cellMaskRef = useRef(null);
  const clearedCellsRef = useRef(null);
  const clearedCountRef = useRef(0);
  const totalCellsRef = useRef(1);

  const particleCanvasRef = useRef(null);
  const particleCtxRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const tickRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const isRevealedRef = useRef(false);
  const lastSpawnTimeRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  // Paint glitter layer and initialize fast offscreen helpers
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    paintSilverBlueGlitter(canvas);
    ctxRef.current = canvas.getContext('2d');
    brushRef.current = createBrushStamp(BRUSH_RADIUS);

    const { mask, total } = buildHeartCellMask();
    cellMaskRef.current = mask;
    clearedCellsRef.current = new Uint8Array(GRID_COLS * GRID_ROWS);
    clearedCountRef.current = 0;
    totalCellsRef.current = total;

    const pCanvas = particleCanvasRef.current;
    if (pCanvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pCanvas.width = P_CANVAS_W * dpr;
      pCanvas.height = P_CANVAS_H * dpr;
      const pCtx = pCanvas.getContext('2d');
      pCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      particleCtxRef.current = pCtx;
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Zero-shadowBlur 60fps star & breeze-dispersion loop
  useEffect(() => {
    tickRef.current = () => {
      const ctx = particleCtxRef.current;
      if (!ctx) return;

      ctx.clearRect(0, 0, P_CANVAS_W, P_CANVAS_H);
      const active = [];

      for (const p of particlesRef.current) {
        p.age += 1;
        const breezeWave = Math.sin(p.age * p.swayFreq + p.phase) * p.swayAmp;
        p.vx += p.breezeX;
        p.vy += p.breezeY + p.gravity;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx + breezeWave;
        p.y += p.vy + Math.cos(p.age * p.swayFreq * 0.75 + p.phase) * (p.swayAmp * 0.45);
        p.rot += p.vRot;
        p.life -= p.decay;

        if (p.life > 0) {
          const twinkle = p.isStar ? 0.65 + 0.35 * Math.sin(p.age * 0.36 + p.phase) : 1;
          const alpha = Math.max(0, p.life * twinkle);

          if (p.isStar) {
            const drawSize = p.size * (0.45 + p.life * 0.7);
            // Fast soft glow halo disc (avoids slow canvas shadowBlur!)
            ctx.globalAlpha = alpha * 0.28;
            ctx.fillStyle = p.glow;
            ctx.beginPath();
            ctx.arc(p.x, p.y, drawSize * 1.45, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            drawFourPointStar(ctx, p.x, p.y, drawSize, p.rot);
          } else {
            const drawR = p.size * (0.55 + p.life * 0.55);
            ctx.globalAlpha = alpha * 0.25;
            ctx.fillStyle = p.glow;
            ctx.beginPath();
            ctx.arc(p.x, p.y, drawR * 2.1, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, drawR, 0, Math.PI * 2);
            ctx.fill();
          }

          active.push(p);
        }
      }

      ctx.globalAlpha = 1;
      particlesRef.current = active;
      if (active.length > 0 && tickRef.current) {
        rafRef.current = requestAnimationFrame(tickRef.current);
      } else {
        rafRef.current = null;
      }
    };
  }, []);

  const spawnSparkleBurst = useCallback(
    (x, y, count = 6, speedScale = 1, pushX = 0, pushY = 0) => {
      const palette = [
        { color: '#ffffff', glow: '#f8cfd6' },
        { color: '#fde4e8', glow: '#f2bac3' },
        { color: '#f6cdd4', glow: '#e8a8b2' },
        { color: '#fff5f7', glow: '#eab4be' },
        { color: '#ecc0c8', glow: '#df9fa9' },
      ];

      const list = particlesRef.current;
      // Keep active count bounded so rapid swiping stays locked at 60fps
      if (list.length > MAX_PARTICLES) {
        list.splice(0, list.length - MAX_PARTICLES + count);
      }

      const px = x + PARTICLE_PAD;
      const py = y + PARTICLE_PAD;
      const awayX = x - CANVAS_W / 2;
      const awayY = y - CANVAS_H * 0.48;
      const awayLen = Math.hypot(awayX, awayY) || 1;
      const outDirX = awayX / awayLen;
      const outDirY = awayY / awayLen;

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (1.1 + Math.random() * 2.8) * speedScale;
        const swatch = palette[Math.floor(Math.random() * palette.length)];
        const isStar = Math.random() > 0.42;

        list.push({
          x: px + (Math.random() - 0.5) * 16,
          y: py + (Math.random() - 0.5) * 16,
          vx: Math.cos(angle) * speed * 0.68 + outDirX * 1.15 + pushX * 0.28,
          vy: Math.sin(angle) * speed * 0.68 + outDirY * 0.9 + pushY * 0.22 - 0.7,
          breezeX: 0.032 + outDirX * 0.025 + Math.random() * 0.018,
          breezeY: -0.022 + outDirY * 0.012 - Math.random() * 0.014,
          swayFreq: 0.07 + Math.random() * 0.07,
          swayAmp: 0.35 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          age: 0,
          gravity: isStar ? 0.016 : 0.032,
          size: isStar ? 3.2 + Math.random() * 4.4 : 1 + Math.random() * 2.1,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.14,
          life: 1,
          decay: isStar ? 0.012 + Math.random() * 0.01 : 0.016 + Math.random() * 0.012,
          isStar,
          color: swatch.color,
          glow: swatch.glow,
        });
      }

      if (!rafRef.current && tickRef.current) {
        rafRef.current = requestAnimationFrame(tickRef.current);
      }
    },
    []
  );

  const markClearedCells = useCallback(
    (x, y) => {
      const mask = cellMaskRef.current;
      const cleared = clearedCellsRef.current;
      if (!mask || !cleared || isRevealedRef.current) return;

      const colStart = Math.max(0, Math.floor(((x - BRUSH_RADIUS) / CANVAS_W) * GRID_COLS));
      const colEnd = Math.min(GRID_COLS - 1, Math.floor(((x + BRUSH_RADIUS) / CANVAS_W) * GRID_COLS));
      const rowStart = Math.max(0, Math.floor(((y - BRUSH_RADIUS) / CANVAS_H) * GRID_ROWS));
      const rowEnd = Math.min(GRID_ROWS - 1, Math.floor(((y + BRUSH_RADIUS) / CANVAS_H) * GRID_ROWS));

      for (let r = rowStart; r <= rowEnd; r++) {
        for (let c = colStart; c <= colEnd; c++) {
          const idx = r * GRID_COLS + c;
          if (mask[idx] && !cleared[idx]) {
            cleared[idx] = 1;
            clearedCountRef.current += 1;
          }
        }
      }

      if (clearedCountRef.current / totalCellsRef.current >= 0.98) {
        isRevealedRef.current = true;
        setIsRevealed(true);
        setBurstKey((prev) => prev + 1);
        spawnSparkleBurst(CANVAS_W / 2, CANVAS_H * 0.48, 36, 1.55);
        onRevealedChange?.(true);
      }
    },
    [onRevealedChange, spawnSparkleBurst]
  );

  const getLocalPoint = (event) => {
    const rect = rectRef.current || canvasRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return {
      x: ((event.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((event.clientY - rect.top) / rect.height) * CANVAS_H,
    };
  };

  const eraseAt = (from, to) => {
    const ctx = ctxRef.current;
    const brush = brushRef.current;
    if (!ctx || !brush) return;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.ceil(dist / 6));

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = from.x + (to.x - from.x) * t;
      const y = from.y + (to.y - from.y) * t;
      ctx.drawImage(brush, x - BRUSH_RADIUS, y - BRUSH_RADIUS);
      markClearedCells(x, y);
    }
    ctx.restore();

    const now = performance.now();
    if (now - lastSpawnTimeRef.current >= 18) {
      lastSpawnTimeRef.current = now;
      const moveDx = Math.max(-14, Math.min(14, to.x - from.x));
      const moveDy = Math.max(-14, Math.min(14, to.y - from.y));
      spawnSparkleBurst(to.x, to.y, dist > 12 ? 8 : 5, 1.05, moveDx, moveDy);
    }
  };

  const handlePointerDown = (event) => {
    if (isRevealedRef.current) return;
    event.preventDefault();
    rectRef.current = event.currentTarget.getBoundingClientRect();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const pt = getLocalPoint(event);
    if (!pt) return;
    isDrawingRef.current = true;
    lastPointRef.current = pt;
    eraseAt(pt, pt);
  };

  const handlePointerMove = (event) => {
    if (!isDrawingRef.current || isRevealedRef.current) return;
    event.preventDefault();
    const pt = getLocalPoint(event);
    if (!pt || !lastPointRef.current) return;
    eraseAt(lastPointRef.current, pt);
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    rectRef.current = null;
  };

  return (
    <div
      className="relative mx-auto w-[238px] select-none sm:w-[264px]"
      style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
    >
      {/* Soft luminous ambient blush-pink glow radiating behind the heart */}
      <div
        className="glow-breathe pointer-events-none absolute -inset-8 rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, rgba(247, 198, 204, 0.48) 0%, rgba(252, 224, 228, 0.24) 56%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle twinkling diamond star glints floating around the heart */}
      {SPARKLE_RING.map((sp, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="sparkle-twinkle pointer-events-none absolute text-white drop-shadow-[0_0_6px_rgba(232,168,180,0.85)]"
          style={{
            left: sp.left,
            top: sp.top,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animationDelay: sp.delay,
          }}
          aria-hidden="true"
        >
          <path
            d="M 12 0 L 14.2 9.8 L 24 12 L 14.2 14.2 L 12 24 L 9.8 14.2 L 0 12 L 9.8 9.8 Z"
            fill="currentColor"
          />
        </svg>
      ))}

      {/* Celebratory scattering star burst on full reveal */}
      {isRevealed && burstKey > 0 && (
        <div
          key={burstKey}
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
          aria-hidden="true"
        >
          {REVEAL_BURST.map((p) => (
            <svg
              key={p.id}
              viewBox="0 0 24 24"
              className="burst-mote absolute"
              style={{
                '--dx': p.dx,
                '--dy': p.dy,
                width: `${p.size + 4}px`,
                height: `${p.size + 4}px`,
                color: p.color,
                filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.9))',
                animationDelay: p.delay,
              }}
              fill="currentColor"
            >
              <path d="M 12 0 L 14.4 9.6 L 24 12 L 14.4 14.4 L 12 24 L 9.6 14.4 L 0 12 L 9.6 9.6 Z" />
            </svg>
          ))}
        </div>
      )}

      {/* Main glowing symmetrical heart shell */}
      <div
        className="relative h-full w-full"
        style={{
          filter:
            'drop-shadow(0 16px 28px rgba(142, 102, 96, 0.22)) drop-shadow(0 3px 10px rgba(132, 82, 68, 0.14))',
        }}
      >
        {/* Clean soft pearl-blush revealed interior */}
        <svg
          viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={`pearl-heart-${safeId}`} cx="50%" cy="42%" r="68%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="56%" stopColor="#fff7f5" />
              <stop offset="88%" stopColor="#f2d8d5" />
              <stop offset="100%" stopColor="#f3d2d7" />
            </radialGradient>
          </defs>
          <path
            d={HEART_SVG_PATH}
            fill={`url(#pearl-heart-${safeId})`}
            stroke="rgba(255, 248, 236, 0.94)"
            strokeWidth="1.6"
          />
        </svg>

        {/* Crisp wedding date centered precisely inside the heart */}
        <div
          className={`pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center pb-2 text-center ${
            isRevealed ? 'date-bloom' : ''
          }`}
        >
          <span
            className="text-[clamp(1.38rem,5.4vw,1.62rem)] font-medium uppercase leading-tight tracking-[0.14em] text-[#a86c6e]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {dayMonth}
          </span>
          <span
            className="mt-0.5 text-[clamp(1.5rem,6vw,1.82rem)] font-medium leading-none tracking-[0.18em] text-[#a86c6e]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {year}
          </span>
        </div>

        {/* Retina HTML5 Canvas glitter foil layer */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Scratch the silver-blue glitter heart to reveal the wedding date"
          className={`absolute inset-0 z-20 h-full w-full touch-none ${
            isRevealed
              ? 'pointer-events-none opacity-0 transition-opacity duration-700'
              : 'cursor-grab opacity-100 active:cursor-grabbing'
          }`}
        />
      </div>

      {/* Expanded sparkle-particle overlay so stars scatter freely past the heart rim */}
      <canvas
        ref={particleCanvasRef}
        className="pointer-events-none absolute z-30"
        style={{
          left: `${(-PARTICLE_PAD / CANVAS_W) * 100}%`,
          top: `${(-PARTICLE_PAD / CANVAS_H) * 100}%`,
          width: `${(P_CANVAS_W / CANVAS_W) * 100}%`,
          height: `${(P_CANVAS_H / CANVAS_H) * 100}%`,
        }}
        aria-hidden="true"
      />
    </div>
  );
}
