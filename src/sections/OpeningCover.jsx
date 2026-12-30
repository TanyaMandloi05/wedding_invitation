import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { weddingData } from '../data/wedding.js';
import { CrossRibbon } from '../components/ui/CrossRibbon.jsx';
import {
  InnerFlapEmbossing,
  OuterDoorEmbossing,
} from '../components/ui/EmbossedOrnament.jsx';
import { CornflowerBlossom } from '../components/ui/BotanicalArtwork.jsx';
import { OrnateFrame } from '../components/ui/OrnateFrame.jsx';

const TIMINGS = {
  openSides: 920,
  openTopBottom: 2150,
  revealed: 3350,
};

const AMBIENT_SPARKLES = [
  { left: '14%', top: '20%', size: 10, delay: '0s' },
  { left: '84%', top: '18%', size: 8, delay: '1.1s' },
  { left: '18%', top: '78%', size: 9, delay: '0.6s' },
  { left: '82%', top: '76%', size: 11, delay: '1.7s' },
  { left: '50%', top: '14%', size: 7, delay: '2.2s' },
];

/**
 * Section 1 — 3D 4-flap embossed pocketfold opening + commanding,
 * royal floral Wedding Introduction reveal.
 */
export function OpeningCover({ onRevealChange, onContinue }) {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, '');
  const [phase, setPhase] = useState('idle');
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  useEffect(() => {
    onRevealChange?.(phase === 'revealed');
  }, [phase, onRevealChange]);

  const handleOpen = useCallback(() => {
    if (phase !== 'idle') return;
    clearTimers();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('revealed');
      return;
    }

    setPhase('untie');
    timersRef.current.push(
      window.setTimeout(() => setPhase('openSides'), TIMINGS.openSides),
      window.setTimeout(() => setPhase('openTopBottom'), TIMINGS.openTopBottom),
      window.setTimeout(() => setPhase('revealed'), TIMINGS.revealed)
    );
  }, [phase, clearTimers]);

  const handleReplay = useCallback(() => {
    clearTimers();
    setPhase('idle');
  }, [clearTimers]);

  const isIdle = phase === 'idle';
  const sidesOpen =
    phase === 'openSides' || phase === 'openTopBottom' || phase === 'revealed';
  const flapsOpen = phase === 'openTopBottom' || phase === 'revealed';
  const isRevealed = phase === 'revealed';
  const textVisible = phase === 'openTopBottom' || phase === 'revealed';

  const { intro } = weddingData;

  return (
    <section
      id="intro"
      className="pocketfold-stage relative min-h-[100dvh] w-full overflow-hidden bg-[#d8e1ea] sm:h-[min(94dvh,56rem)] sm:min-h-[46rem]"
      aria-label="Wedding introduction"
    >
      {/* Shared cotton paper fiber grain filter */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={`cotton-grain-${safeId}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.86"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.45  0 0 0 0 0.44  0 0 0 0 0.42  0 0 0 0.065 0"
            />
          </filter>
        </defs>
      </svg>

      {/* ─── LAYER 0: ROYAL EMBOSSED WEDDING INTRODUCTION ─── */}
      <div className="vintage-dusty-canvas relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-16 text-center sm:h-full sm:min-h-[46rem] sm:px-8 sm:py-14">
        {/* Fine tactile watercolor paper grain */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-85" aria-hidden="true">
          <rect width="100%" height="100%" filter={`url(#cotton-grain-${safeId})`} />
        </svg>

        {/* Ornate vintage double-line frame + baroque corners */}
        <OrnateFrame />

        {/* Lush embossed dusty-blue cornflower clusters framing all 4 corners */}
        <svg
          viewBox="0 0 220 220"
          className="pointer-events-none absolute -left-8 -top-8 w-40 opacity-95 sm:-left-6 sm:-top-6 sm:w-44"
          aria-hidden="true"
        >
          <path
            d="M 10 198 C 20 128, 54 68, 128 24 M 44 104 C 34 72, 40 44, 58 24 M 86 64 C 118 60, 148 64, 174 78"
            fill="none"
            stroke="#eef1f5"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.88"
          />
          <CornflowerBlossom cx={64} cy={66} radius={38} rotation={16} seed={801} petalCount={22} />
          <CornflowerBlossom cx={126} cy={42} radius={26} rotation={48} seed={819} petalCount={18} />
          <CornflowerBlossom cx={40} cy={126} radius={24} rotation={-20} seed={831} petalCount={18} />
        </svg>

        <svg
          viewBox="0 0 220 220"
          className="pointer-events-none absolute -right-8 -top-8 w-36 opacity-85 sm:-right-6 sm:-top-6 sm:w-40"
          style={{ transform: 'scaleX(-1)' }}
          aria-hidden="true"
        >
          <path
            d="M 10 190 C 24 122, 58 66, 130 26"
            fill="none"
            stroke="#eef1f5"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <CornflowerBlossom cx={68} cy={64} radius={32} rotation={24} seed={851} petalCount={20} />
          <CornflowerBlossom cx={122} cy={42} radius={20} rotation={62} seed={863} petalCount={16} />
        </svg>

        <svg
          viewBox="0 0 220 220"
          className="pointer-events-none absolute -bottom-8 -right-8 w-40 opacity-95 sm:-bottom-6 sm:-right-6 sm:w-44"
          style={{ transform: 'rotate(180deg)' }}
          aria-hidden="true"
        >
          <path
            d="M 10 198 C 20 128, 54 68, 128 24 M 44 104 C 34 72, 40 44, 58 24 M 86 64 C 118 60, 148 64, 174 78"
            fill="none"
            stroke="#eef1f5"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.88"
          />
          <CornflowerBlossom cx={64} cy={66} radius={38} rotation={12} seed={901} petalCount={22} />
          <CornflowerBlossom cx={126} cy={42} radius={26} rotation={44} seed={919} petalCount={18} />
          <CornflowerBlossom cx={40} cy={126} radius={24} rotation={-18} seed={931} petalCount={18} />
        </svg>

        <svg
          viewBox="0 0 220 220"
          className="pointer-events-none absolute -bottom-8 -left-8 w-36 opacity-85 sm:-bottom-6 sm:-left-6 sm:w-40"
          style={{ transform: 'scaleY(-1)' }}
          aria-hidden="true"
        >
          <path
            d="M 10 190 C 24 122, 58 66, 130 26"
            fill="none"
            stroke="#eef1f5"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <CornflowerBlossom cx={68} cy={64} radius={32} rotation={-16} seed={951} petalCount={20} />
          <CornflowerBlossom cx={122} cy={42} radius={20} rotation={38} seed={963} petalCount={16} />
        </svg>

        {/* Subtle twinkling ambient starlight accents */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {AMBIENT_SPARKLES.map((sp, idx) => (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              className="sparkle-twinkle absolute text-white/80"
              style={{
                left: sp.left,
                top: sp.top,
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                animationDelay: sp.delay,
              }}
            >
              <path
                d="M 12 0 L 14.5 9.5 L 24 12 L 14.5 14.5 L 12 24 L 9.5 14.5 L 0 12 L 9.5 9.5 Z"
                fill="currentColor"
              />
            </svg>
          ))}
        </div>

        {/* Soft luminous halo behind the centerpiece names for razor-sharp readability */}
        <div
          className="pointer-events-none absolute inset-x-4 top-1/2 h-[30rem] -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, rgba(255, 253, 249, 0.88) 0%, rgba(252, 249, 244, 0.56) 56%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* ─── COMMANDING SECTION 1 TYPOGRAPHY ─── */}
        <div className="relative z-10 flex w-full max-w-[24rem] flex-col items-center">
          {/* Top festive headline */}
          <div
            className={`cover-line flex flex-col items-center ${
              textVisible ? 'cover-line-visible' : ''
            }`}
            style={{ transitionDelay: textVisible ? '380ms' : '0ms' }}
          >
            <svg viewBox="0 0 160 22" className="mb-3 h-5 w-36 text-[#4f6782]" aria-hidden="true">
              <line x1="6" y1="11" x2="58" y2="11" stroke="currentColor" strokeWidth="1" opacity="0.55" />
              <line x1="102" y1="11" x2="154" y2="11" stroke="currentColor" strokeWidth="1" opacity="0.55" />
              <path
                d="M 80 2 L 83.2 7.8 L 89 11 L 83.2 14.2 L 80 20 L 76.8 14.2 L 71 11 L 76.8 7.8 Z"
                fill="currentColor"
                opacity="0.85"
              />
              <circle cx="64" cy="11" r="1.8" fill="currentColor" opacity="0.65" />
              <circle cx="96" cy="11" r="1.8" fill="currentColor" opacity="0.65" />
            </svg>

            <p
              className="royal-ink text-[clamp(0.95rem,3.9vw,1.15rem)] font-semibold uppercase tracking-[0.22em] text-[#3a4f66]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {intro.heading}
            </p>
          </div>

          {/* Groom block */}
          <div
            className={`cover-line mt-8 flex flex-col items-center sm:mt-9 ${
              textVisible ? 'cover-line-visible' : ''
            }`}
            style={{ transitionDelay: textVisible ? '620ms' : '0ms' }}
          >
            <h1
              className="royal-ink text-balance text-[clamp(1.75rem,7.2vw,2.25rem)] font-medium uppercase leading-[1.18] tracking-[0.12em] text-[#263648]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {intro.groom.name}
            </h1>
            <p className="mt-2.5 max-w-[20.5rem] text-[clamp(0.98rem,3.9vw,1.12rem)] italic font-medium leading-[1.55] tracking-[0.02em] text-[#454a52]">
              {intro.groom.relation}
            </p>
          </div>

          {/* Grand calligraphic "&" separator */}
          <div
            className={`cover-line my-5 flex w-full max-w-[14rem] items-center justify-center gap-4 sm:my-6 ${
              textVisible ? 'cover-line-visible' : ''
            }`}
            style={{ transitionDelay: textVisible ? '840ms' : '0ms' }}
            aria-hidden="true"
          >
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#4e6682]/65" />
            <span
              className="text-[clamp(3.3rem,13vw,4.35rem)] leading-[0.8] text-[#3e5875]"
              style={{
                fontFamily: 'var(--font-script)',
                textShadow: '0 2px 0 rgba(255,255,255,0.9)',
              }}
            >
              &amp;
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#4e6682]/65" />
          </div>

          {/* Bride block */}
          <div
            className={`cover-line flex flex-col items-center ${
              textVisible ? 'cover-line-visible' : ''
            }`}
            style={{ transitionDelay: textVisible ? '1040ms' : '0ms' }}
          >
            <h2
              className="royal-ink text-[clamp(1.85rem,7.8vw,2.45rem)] font-medium uppercase leading-[1.16] tracking-[0.13em] text-[#263648]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {intro.bride.name}
            </h2>
            <p className="mt-2.5 max-w-[20.5rem] text-[clamp(0.98rem,3.9vw,1.12rem)] italic font-medium leading-[1.55] tracking-[0.02em] text-[#454a52]">
              {intro.bride.relation}
            </p>
          </div>
        </div>

        {/* Subtle Replay button tucked neatly at top-right once opened */}
        <button
          type="button"
          onClick={handleReplay}
          aria-label={intro.replayLabel}
          className={`absolute right-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#46576a]/25 bg-white/65 px-3 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#354659] backdrop-blur-sm transition-all duration-700 hover:bg-white focus:outline-none ${
            isRevealed
              ? 'cursor-pointer opacity-100'
              : 'pointer-events-none -translate-y-1 opacity-0'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Replay
        </button>

        {/* Prominent graceful cue to scroll down into Section 2 (Scratch to Reveal) */}
        <button
          type="button"
          onClick={onContinue}
          className={`absolute bottom-7 z-20 flex flex-col items-center gap-1.5 text-[#2d4054] transition-all duration-700 hover:text-[#1c2b3b] focus:outline-none ${
            isRevealed
              ? 'cursor-pointer opacity-100'
              : 'pointer-events-none translate-y-2 opacity-0'
          }`}
        >
          <span className="rounded-full border border-[#46576a]/25 bg-white/65 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] backdrop-blur-sm">
            {intro.scrollPrompt}
          </span>
          <svg
            viewBox="0 0 24 24"
            className="scroll-cue-bob h-5 w-5 text-[#3e5875]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* ─── LAYER 1: INNER TOP & BOTTOM 3D EMBOSSED FLAPS ─── */}
      <div
        className={`pointer-events-none absolute inset-0 z-20 ${
          isRevealed ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ transition: 'opacity 500ms ease 400ms' }}
        aria-hidden="true"
      >
        <div
          className="door-3d embossed-door-paper absolute inset-x-0 top-0 h-[31%] overflow-hidden"
          style={{
            transformOrigin: 'top center',
            transform: flapsOpen ? 'rotateX(112deg)' : 'rotateX(0deg)',
            transition: 'transform 1250ms cubic-bezier(0.32, 0.04, 0.22, 1)',
            boxShadow:
              '0 14px 28px rgba(58, 52, 46, 0.26), inset 0 -1px 0 rgba(255,255,255,0.75)',
          }}
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-80" aria-hidden="true">
            <rect width="100%" height="100%" filter={`url(#cotton-grain-${safeId})`} />
          </svg>
          <InnerFlapEmbossing position="top" className="relative h-full w-full" />
          <div className="absolute inset-x-0 bottom-0 h-[1px] bg-[#c7bdb0]/70" />
        </div>

        <div
          className="door-3d embossed-door-paper absolute inset-x-0 bottom-0 h-[29%] overflow-hidden"
          style={{
            transformOrigin: 'bottom center',
            transform: flapsOpen ? 'rotateX(-112deg)' : 'rotateX(0deg)',
            transition: 'transform 1250ms cubic-bezier(0.32, 0.04, 0.22, 1)',
            boxShadow:
              '0 -14px 28px rgba(58, 52, 46, 0.26), inset 0 1px 0 rgba(255,255,255,0.75)',
          }}
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-80" aria-hidden="true">
            <rect width="100%" height="100%" filter={`url(#cotton-grain-${safeId})`} />
          </svg>
          <InnerFlapEmbossing position="bottom" className="relative h-full w-full" />
          <div className="absolute inset-x-0 top-0 h-[1px] bg-[#c7bdb0]/70" />
        </div>
      </div>

      {/* ─── LAYER 2: OUTER LEFT & RIGHT 3D EMBOSSED DOORS ─── */}
      <div
        className={`pointer-events-none absolute inset-0 z-30 ${
          flapsOpen ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ transition: 'opacity 500ms ease 650ms' }}
        aria-hidden="true"
      >
        <div
          className="door-3d embossed-door-paper absolute inset-y-0 left-0 w-1/2 overflow-hidden"
          style={{
            transformOrigin: 'left center',
            transform: sidesOpen ? 'rotateY(-112deg)' : 'rotateY(0deg)',
            transition: 'transform 1350ms cubic-bezier(0.34, 0.04, 0.22, 1)',
            boxShadow: sidesOpen
              ? '18px 0 38px rgba(48, 42, 36, 0.34)'
              : 'inset -10px 0 18px rgba(120, 108, 92, 0.09)',
          }}
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-80" aria-hidden="true">
            <rect width="100%" height="100%" filter={`url(#cotton-grain-${safeId})`} />
          </svg>
          <OuterDoorEmbossing side="left" className="relative h-full w-full" />
          <div className="absolute inset-y-0 right-0 w-[1px] bg-[#bdb2a4]/75" />
        </div>

        <div
          className="door-3d embossed-door-paper absolute inset-y-0 right-0 w-1/2 overflow-hidden"
          style={{
            transformOrigin: 'right center',
            transform: sidesOpen ? 'rotateY(112deg)' : 'rotateY(0deg)',
            transition: 'transform 1350ms cubic-bezier(0.34, 0.04, 0.22, 1)',
            boxShadow: sidesOpen
              ? '-18px 0 38px rgba(48, 42, 36, 0.34)'
              : 'inset 10px 0 18px rgba(120, 108, 92, 0.09)',
          }}
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-80" aria-hidden="true">
            <rect width="100%" height="100%" filter={`url(#cotton-grain-${safeId})`} />
          </svg>
          <OuterDoorEmbossing side="right" className="relative h-full w-full" />
          <div className="absolute inset-y-0 left-0 w-[1px] bg-[#fffdf9]/85" />
        </div>
      </div>

      {/* ─── LAYER 3: FULL-VIEWPORT SILK CROSS RIBBON & CENTER BOW ─── */}
      <CrossRibbon phase={phase} onOpen={handleOpen} />

      {/* ─── CLEAR INVITING OPEN PROMPT ─── */}
      <button
        type="button"
        onClick={handleOpen}
        className={`prompt-gentle-pulse absolute bottom-8 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/90 bg-[#f8f5ef]/92 px-5 py-2 text-[0.76rem] font-semibold uppercase tracking-[0.22em] text-[#3a4a5c] shadow-md backdrop-blur-sm transition-all duration-500 hover:bg-white focus:outline-none ${
          isIdle
            ? 'cursor-pointer opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        {intro.promptText}
      </button>
    </section>
  );
}
