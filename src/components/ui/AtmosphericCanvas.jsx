import { useEffect, useRef } from 'react';

/**
 * Full-viewport 60fps cinematic HTML5 Canvas background engine.
 *
 * Layers (back -> front):
 *   1. Flowing organic dusty-blue & warm-pearl watercolor wash clouds
 *   2. Slowly sweeping diffused diagonal light rays
 *   3. Multi-depth glowing bokeh light orbs
 *   4. Gently twinkling & fading sparkles / 4-point mini stars
 *
 * Respects prefers-reduced-motion (renders a single serene frame).
 */

function createScene(width, height) {
  const clouds = [
    { x: 0.16, y: 0.18, r: 0.56, speedX: 0.00018, speedY: 0.00014, phase: 0.2, color: 'rgba(92, 122, 154, 0.42)' },
    { x: 0.84, y: 0.24, r: 0.52, speedX: 0.00015, speedY: 0.00017, phase: 1.9, color: 'rgba(116, 146, 178, 0.36)' },
    { x: 0.5, y: 0.48, r: 0.48, speedX: 0.00012, speedY: 0.00011, phase: 3.1, color: 'rgba(244, 238, 228, 0.44)' },
    { x: 0.2, y: 0.82, r: 0.5, speedX: 0.00016, speedY: 0.00013, phase: 4.5, color: 'rgba(102, 132, 164, 0.38)' },
    { x: 0.82, y: 0.78, r: 0.54, speedX: 0.00014, speedY: 0.00016, phase: 5.4, color: 'rgba(84, 112, 144, 0.36)' },
  ];

  const rays = [
    { baseX: 0.12, width: 0.24, speed: 0.00022, phase: 0.0, alpha: 0.22 },
    { baseX: 0.36, width: 0.18, speed: 0.00018, phase: 2.1, alpha: 0.17 },
    { baseX: 0.64, width: 0.22, speed: 0.00025, phase: 4.0, alpha: 0.15 },
    { baseX: 0.88, width: 0.16, speed: 0.00019, phase: 5.2, alpha: 0.14 },
  ];

  const orbCount = Math.min(20, Math.max(12, Math.round((width * height) / 72000)));
  const orbs = Array.from({ length: orbCount }, (_, i) => {
    const isLarge = i % 3 === 0;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: isLarge ? 36 + Math.random() * 54 : 10 + Math.random() * 24,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(0.12 + Math.random() * 0.28),
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.001 + Math.random() * 0.0014,
      baseAlpha: isLarge ? 0.18 + Math.random() * 0.14 : 0.32 + Math.random() * 0.26,
      tint:
        i % 4 === 0
          ? '255, 250, 240'
          : i % 3 === 0
            ? '214, 230, 246'
            : '255, 255, 255',
    };
  });

  const sparkCount = Math.min(72, Math.max(40, Math.round((width * height) / 18000)));
  const sparkles = Array.from({ length: sparkCount }, (_, i) => {
    const isStar = i % 4 === 0;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size: isStar ? 4.2 + Math.random() * 4.5 : 1.1 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(0.06 + Math.random() * 0.18),
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.0016 + Math.random() * 0.0026,
      isStar,
      color: i % 5 === 0 ? '248, 238, 214' : i % 3 === 0 ? '220, 236, 252' : '255, 255, 255',
    };
  });

  return { clouds, rays, orbs, sparkles };
}

function drawStar(ctx, x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x + size * 0.15, y - size * 0.15, x + size, y);
  ctx.quadraticCurveTo(x + size * 0.15, y + size * 0.15, x, y + size);
  ctx.quadraticCurveTo(x - size * 0.15, y + size * 0.15, x - size, y);
  ctx.quadraticCurveTo(x - size * 0.15, y - size * 0.15, x, y - size);
  ctx.closePath();
  ctx.fill();
}

export function AtmosphericCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = null;
    let scene = createScene(width, height);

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

    const renderFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Deeper, richer seamless dusty-blue & warm pearl base gradient
      const base = ctx.createLinearGradient(0, 0, width * 0.4, height);
      base.addColorStop(0, '#9eb6ce');
      base.addColorStop(0.28, '#c0d1e2');
      base.addColorStop(0.55, '#d5dde5');
      base.addColorStop(0.78, '#b6c9dc');
      base.addColorStop(1, '#98b0c9');
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, width, height);

      // 2. Flowing organic watercolor clouds (no half-and-half split)
      const minDim = Math.max(width, height);
      for (const c of scene.clouds) {
        const cx = (c.x + Math.sin(time * c.speedX + c.phase) * 0.08) * width;
        const cy = (c.y + Math.cos(time * c.speedY + c.phase) * 0.07) * height;
        const radius = c.r * minDim;
        const g = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius);
        g.addColorStop(0, c.color);
        g.addColorStop(0.55, c.color.replace(/[\d.]+\)$/, '0.12)'));
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Diffused diagonal sunlight rays moving softly across the screen
      ctx.save();
      for (const ray of scene.rays) {
        const shiftX = Math.sin(time * ray.speed + ray.phase) * width * 0.09;
        const rx = ray.baseX * width + shiftX;
        const rw = ray.width * width;
        const breathe = 0.68 + 0.32 * Math.sin(time * ray.speed * 1.4 + ray.phase);
        const alpha = ray.alpha * breathe;

        ctx.save();
        ctx.translate(rx, -height * 0.25);
        ctx.rotate(-0.42);
        const rg = ctx.createLinearGradient(0, 0, rw, 0);
        rg.addColorStop(0, 'rgba(255, 253, 249, 0)');
        rg.addColorStop(0.5, `rgba(255, 253, 249, ${alpha.toFixed(3)})`);
        rg.addColorStop(1, 'rgba(255, 253, 249, 0)');
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, rw, height * 1.8);
        ctx.restore();
      }
      ctx.restore();

      // 4. Soft glowing bokeh light orbs drifting slowly upward & across
      for (const orb of scene.orbs) {
        if (!prefersReduced) {
          orb.x += orb.vx;
          orb.y += orb.vy;
          if (orb.y < -orb.r * 1.4) {
            orb.y = height + orb.r * 1.4;
            orb.x = Math.random() * width;
          }
          if (orb.x < -orb.r * 1.4) orb.x = width + orb.r * 1.4;
          if (orb.x > width + orb.r * 1.4) orb.x = -orb.r * 1.4;
        }

        const pulse = 0.72 + 0.28 * Math.sin(time * orb.pulseSpeed + orb.phase);
        const alpha = orb.baseAlpha * pulse;
        const og = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        og.addColorStop(0, `rgba(${orb.tint}, ${(alpha * 1.15).toFixed(3)})`);
        og.addColorStop(0.45, `rgba(${orb.tint}, ${(alpha * 0.5).toFixed(3)})`);
        og.addColorStop(1, `rgba(${orb.tint}, 0)`);
        ctx.fillStyle = og;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Gently twinkling sparkling particles & mini 4-point stars
      for (const sp of scene.sparkles) {
        if (!prefersReduced) {
          sp.x += sp.vx;
          sp.y += sp.vy;
          if (sp.y < -16) {
            sp.y = height + 16;
            sp.x = Math.random() * width;
          }
          if (sp.x < -16) sp.x = width + 16;
          if (sp.x > width + 16) sp.x = -16;
        }

        // Smooth fade-in/out twinkling wave
        const wave = 0.5 + 0.5 * Math.sin(time * sp.twinkleSpeed + sp.phase);
        const alpha = Math.pow(wave, 1.8) * 0.92;
        if (alpha < 0.04) continue;

        // Subtle center softness so names remain effortlessly crisp
        const dx = (sp.x - width * 0.5) / (width * 0.42);
        const dy = (sp.y - height * 0.5) / (height * 0.42);
        const centerDist = Math.hypot(dx, dy);
        const centerEase = Math.min(1, 0.48 + centerDist * 0.58);
        const finalAlpha = alpha * centerEase;

        if (sp.isStar) {
          const glowR = sp.size * 2.1;
          const sg = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, glowR);
          sg.addColorStop(0, `rgba(${sp.color}, ${(finalAlpha * 0.55).toFixed(3)})`);
          sg.addColorStop(1, `rgba(${sp.color}, 0)`);
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, glowR, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${sp.color}, ${finalAlpha.toFixed(3)})`;
          drawStar(ctx, sp.x, sp.y, sp.size * (0.65 + wave * 0.45));
        } else {
          ctx.fillStyle = `rgba(${sp.color}, ${(finalAlpha * 0.35).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 2.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${sp.color}, ${finalAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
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
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
