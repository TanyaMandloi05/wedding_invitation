import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-coupled luxury watercolor floral background paired with a lightweight
 * 60fps HTML5 Canvas shimmer overlay.
 *
 * - The painted watercolor panels sit `absolute inset-0` inside `<main>`, so
 *   the blush blossoms, champagne-gold veining, tiny gold hearts, and leafy
 *   twigs genuinely scroll along with the invitation like one continuous
 *   hand-painted stationery scroll.
 * - Alternating vertical/horizontal mirroring + soft cream seam feathering
 *   keep the transition between bands completely invisible.
 * - The live champagne-gold sparkle/ray canvas gently shifts with subtle
 *   scroll parallax for rich layered depth.
 */

function createScene(width, height) {
  const rays = [
    { baseX: 0.16, width: 0.22, speed: 0.0002, phase: 0.0, alpha: 0.15 },
    { baseX: 0.52, width: 0.18, speed: 0.00017, phase: 2.3, alpha: 0.11 },
    { baseX: 0.84, width: 0.2, speed: 0.00023, phase: 4.1, alpha: 0.12 },
  ];

  const orbCount = Math.min(14, Math.max(8, Math.round((width * height) / 96000)));
  const orbs = Array.from({ length: orbCount }, (_, i) => {
    const isLarge = i % 3 === 0;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: isLarge ? 32 + Math.random() * 48 : 10 + Math.random() * 20,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(0.1 + Math.random() * 0.22),
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.0009 + Math.random() * 0.0012,
      baseAlpha: isLarge ? 0.14 + Math.random() * 0.1 : 0.24 + Math.random() * 0.2,
      tint:
        i % 3 === 0
          ? '247, 198, 199'
          : i % 2 === 0
            ? '252, 224, 226'
            : '255, 248, 248',
    };
  });

  const sparkCount = Math.min(54, Math.max(30, Math.round((width * height) / 24000)));
  const sparkles = Array.from({ length: sparkCount }, (_, i) => {
    const isStar = i % 5 === 0;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size: isStar ? 3.8 + Math.random() * 4 : 1.1 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -(0.05 + Math.random() * 0.16),
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.0015 + Math.random() * 0.0024,
      isStar,
      color: i % 4 === 0 ? '224, 198, 162' : i % 2 === 0 ? '247, 198, 199' : '252, 232, 234',
    };
  });

  return { rays, orbs, sparkles };
}

function drawStar(ctx, x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x + size * 0.16, y - size * 0.16, x + size, y);
  ctx.quadraticCurveTo(x + size * 0.16, y + size * 0.16, x, y + size);
  ctx.quadraticCurveTo(x - size * 0.16, y + size * 0.16, x - size, y);
  ctx.quadraticCurveTo(x - size * 0.16, y - size * 0.16, x, y - size);
  ctx.closePath();
  ctx.fill();
}

function wrapY(y, height, pad) {
  const span = height + pad * 2;
  return ((((y + pad) % span) + span) % span) - pad;
}

const CHAPTERS = [
  {
    mobile: '/images/bg-ch1-mobile.webp',
    desktop: '/images/bg-ch1-desktop.webp',
    seamColor: '252, 248, 244',
  },
  {
    mobile: '/images/bg-ch2-mobile.webp',
    desktop: '/images/bg-ch2-desktop.webp',
    seamColor: '250, 244, 238',
  },
  {
    mobile: '/images/bg-ch3-mobile.webp',
    desktop: '/images/bg-ch3-desktop.webp',
    seamColor: '250, 240, 238',
  },
];

export function AtmosphericCanvas() {
  const backdropRef = useRef(null);
  const canvasRef = useRef(null);
  const [layout, setLayout] = useState({ tiles: 1, tileHeight: 900 });

  // Measure the scrolling parent height so watercolor panels cover 100% seamlessly
  useEffect(() => {
    const el = backdropRef.current;
    if (!el) return;

    const computeLayout = () => {
      const parentHeight = el.parentElement?.scrollHeight || el.getBoundingClientRect().height || window.innerHeight;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Preserve natural watercolor proportions on both mobile (9:16) and desktop (16:9)
      const tileHeight =
        vw >= 768
          ? Math.round(Math.min(Math.max(vh * 1.02, vw * 0.5625), 1180))
          : Math.round(Math.max(vh * 1.04, vw * 1.48));
      const tiles = Math.max(1, Math.ceil(parentHeight / tileHeight) + 1);
      setLayout((prev) =>
        prev.tiles === tiles && Math.abs(prev.tileHeight - tileHeight) < 8
          ? prev
          : { tiles, tileHeight }
      );
    };

    computeLayout();

    let ro = null;
    if (typeof ResizeObserver !== 'undefined' && el.parentElement) {
      ro = new ResizeObserver(computeLayout);
      ro.observe(el.parentElement);
    }
    window.addEventListener('resize', computeLayout);
    window.addEventListener('load', computeLayout);

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', computeLayout);
      window.removeEventListener('load', computeLayout);
    };
  }, []);

  // Subtle 60fps floating champagne-gold particles & light rays with gentle scroll parallax
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let scrollY = window.scrollY || 0;
    let rafId = null;
    let scene = createScene(width, height);

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene = createScene(width, height);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    const renderFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle warm diffused sunlight rays
      for (const ray of scene.rays) {
        const shiftX = Math.sin(time * ray.speed + ray.phase) * width * 0.08;
        const rx = ray.baseX * width + shiftX;
        const rw = ray.width * width;
        const breathe = 0.65 + 0.35 * Math.sin(time * ray.speed * 1.3 + ray.phase);
        const alpha = ray.alpha * breathe;

        ctx.save();
        ctx.translate(rx, -height * 0.25);
        ctx.rotate(-0.42);
        const rg = ctx.createLinearGradient(0, 0, rw, 0);
        rg.addColorStop(0, 'rgba(255, 252, 245, 0)');
        rg.addColorStop(0.5, `rgba(255, 252, 245, ${alpha.toFixed(3)})`);
        rg.addColorStop(1, 'rgba(255, 252, 245, 0)');
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, rw, height * 1.8);
        ctx.restore();
      }

      // 2. Soft bokeh orbs drifting slowly with 0.22× vertical scroll parallax
      const orbParallax = scrollY * 0.22;
      for (const orb of scene.orbs) {
        if (!prefersReduced) {
          orb.x += orb.vx;
          orb.y += orb.vy;
          if (orb.x < -orb.r * 1.4) orb.x = width + orb.r * 1.4;
          if (orb.x > width + orb.r * 1.4) orb.x = -orb.r * 1.4;
        }
        const drawY = wrapY(orb.y - orbParallax, height, orb.r * 1.4);

        const pulse = 0.72 + 0.28 * Math.sin(time * orb.pulseSpeed + orb.phase);
        const alpha = orb.baseAlpha * pulse;
        const og = ctx.createRadialGradient(orb.x, drawY, 0, orb.x, drawY, orb.r);
        og.addColorStop(0, `rgba(${orb.tint}, ${(alpha * 1.05).toFixed(3)})`);
        og.addColorStop(0.5, `rgba(${orb.tint}, ${(alpha * 0.4).toFixed(3)})`);
        og.addColorStop(1, `rgba(${orb.tint}, 0)`);
        ctx.fillStyle = og;
        ctx.beginPath();
        ctx.arc(orb.x, drawY, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Gently twinkling champagne-gold foil dust & 4-point stars with 0.35× scroll parallax
      const sparkParallax = scrollY * 0.35;
      for (const sp of scene.sparkles) {
        if (!prefersReduced) {
          sp.x += sp.vx;
          sp.y += sp.vy;
          if (sp.x < -16) sp.x = width + 16;
          if (sp.x > width + 16) sp.x = -16;
        }
        const drawY = wrapY(sp.y - sparkParallax, height, 16);

        const wave = 0.5 + 0.5 * Math.sin(time * sp.twinkleSpeed + sp.phase);
        const alpha = Math.pow(wave, 1.75) * 0.85;
        if (alpha < 0.05) continue;

        const dx = (sp.x - width * 0.5) / (width * 0.42);
        const dy = (drawY - height * 0.5) / (height * 0.42);
        const centerDist = Math.hypot(dx, dy);
        const centerEase = Math.min(1, 0.45 + centerDist * 0.58);
        const finalAlpha = alpha * centerEase;

        if (sp.isStar) {
          const glowR = sp.size * 2.1;
          const sg = ctx.createRadialGradient(sp.x, drawY, 0, sp.x, drawY, glowR);
          sg.addColorStop(0, `rgba(${sp.color}, ${(finalAlpha * 0.5).toFixed(3)})`);
          sg.addColorStop(1, `rgba(${sp.color}, 0)`);
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(sp.x, drawY, glowR, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${sp.color}, ${finalAlpha.toFixed(3)})`;
          drawStar(ctx, sp.x, drawY, sp.size * (0.65 + wave * 0.45));
        } else {
          ctx.fillStyle = `rgba(${sp.color}, ${(finalAlpha * 0.34).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sp.x, drawY, sp.size * 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${sp.color}, ${finalAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sp.x, drawY, sp.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Scroll-linked evolving butterfly watercolor chapters (1 -> 2 -> 3 as you scroll!) */}
      <div
        ref={backdropRef}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {Array.from({ length: layout.tiles }, (_, idx) => {
          const chapter = CHAPTERS[idx % CHAPTERS.length];
          const prevChapter = CHAPTERS[(idx - 1 + CHAPTERS.length) % CHAPTERS.length];
          const nextChapter = CHAPTERS[(idx + 1) % CHAPTERS.length];
          // Gently mirror only on the second cycle (idx >= 3) so every scroll band feels fresh & unique
          const cycle = Math.floor(idx / CHAPTERS.length);
          const flipX = cycle % 2 === 1;

          return (
            <div
              key={idx}
              className="relative w-full overflow-hidden"
              style={{ height: `${layout.tileHeight}px` }}
            >
              <picture className="block h-full w-full">
                <source
                  media="(min-width: 768px)"
                  srcSet={chapter.desktop}
                  type="image/webp"
                />
                <img
                  src={chapter.mobile}
                  alt=""
                  className="h-full w-full object-cover object-center select-none"
                  style={flipX ? { transform: 'scaleX(-1)' } : undefined}
                  decoding="async"
                  draggable={false}
                />
              </picture>

              {/* Soft atmospheric tone dissolve blending each chapter seamlessly into the next */}
              {idx > 0 && (
                <div
                  className="absolute inset-x-0 top-0 h-32 sm:h-40"
                  style={{
                    background: `linear-gradient(180deg, rgba(${prevChapter.seamColor}, 0.85) 0%, rgba(${chapter.seamColor}, 0) 100%)`,
                  }}
                />
              )}
              {idx < layout.tiles - 1 && (
                <div
                  className="absolute inset-x-0 bottom-0 h-32 sm:h-40"
                  style={{
                    background: `linear-gradient(0deg, rgba(${nextChapter.seamColor}, 0.85) 0%, rgba(${chapter.seamColor}, 0) 100%)`,
                  }}
                />
              )}
            </div>
          );
        })}

        {/* Whisper-soft center cream mist keeping typography effortlessly sharp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(252, 248, 244, 0.02) 0%, rgba(252, 248, 244, 0.14) 28%, rgba(252, 248, 244, 0.18) 50%, rgba(252, 248, 244, 0.14) 72%, rgba(252, 248, 244, 0.02) 100%)',
          }}
        />
      </div>

      {/* Live twinkling champagne-gold dust & light-ray overlay with gentle scroll parallax */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        aria-hidden="true"
      />
    </>
  );
}
