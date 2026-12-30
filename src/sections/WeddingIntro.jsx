import { weddingData } from '../data/wedding.js';
import { DelicateFloralSprig } from '../components/ui/BotanicalArtwork.jsx';

/**
 * Section 1 — Modern, borderless, full-viewport Wedding Introduction.
 * No card frame, no vertical borders — just airy luminous ivory/dusty-blue
 * atmosphere, subtle floral accents, and commanding editorial typography.
 */
export function WeddingIntro({ isRevealed, onReplay, onContinue }) {
  const { intro } = weddingData;

  return (
    <section
      id="intro"
      className={`relative z-[2] flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-20 text-center transition-opacity duration-700 sm:px-10 md:px-16 ${
        isRevealed ? 'opacity-100' : 'opacity-0'
      }`}
      aria-label="Wedding introduction"
    >
      {/* Delicate fine-line watercolor botanical sprigs softly tucked in outer corners */}
      <DelicateFloralSprig
        className="pointer-events-none absolute -left-14 -top-12 w-48 opacity-40 sm:-left-10 sm:-top-8 sm:w-60"
      />

      <div
        className="pointer-events-none absolute -bottom-14 -right-14 w-48 rotate-180 opacity-40 sm:-bottom-10 sm:-right-8 sm:w-60"
        aria-hidden="true"
      >
        <DelicateFloralSprig className="h-auto w-full" />
      </div>

      {/* Subtle breathing ambient pearl halo behind the names */}
      <div
        className="glow-breathe pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[42rem] sm:w-[42rem]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255, 254, 251, 0.85) 0%, rgba(244, 248, 252, 0.35) 58%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Quiet minimal Replay action floating unobtrusively at top-right */}
      <button
        type="button"
        onClick={onReplay}
        aria-label={intro.replayLabel}
        className={`absolute right-5 top-5 z-20 inline-flex cursor-pointer items-center gap-1.5 text-[0.68rem] uppercase tracking-[0.22em] text-[#556b82] opacity-65 transition-all duration-500 hover:opacity-100 focus:outline-none sm:right-8 sm:top-7 ${
          isRevealed ? 'translate-y-0' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        <span className="hidden sm:inline">Replay</span>
      </button>

      {/* ─── COMMANDING BORDERLESS EDITORIAL TYPOGRAPHY ─── */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        {/* Top headline */}
        <p
          className={`intro-line text-[clamp(0.88rem,2.7vw,1.12rem)] font-semibold uppercase tracking-[0.3em] text-[#163354] ${
            isRevealed ? 'intro-line-visible' : ''
          }`}
          style={{
            fontFamily: 'var(--font-display)',
            transitionDelay: isRevealed ? '120ms' : '0ms',
          }}
        >
          {intro.heading}
        </p>

        {/* Delicate dark-blue heart accent */}
        <svg
          viewBox="0 0 24 24"
          className={`intro-line my-5 h-4 w-4 text-[#122c4a] sm:my-6 sm:h-[18px] sm:w-[18px] ${
            isRevealed ? 'intro-line-visible' : ''
          }`}
          style={{ transitionDelay: isRevealed ? '240ms' : '0ms' }}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
        </svg>

        {/* Groom */}
        <div
          className={`intro-line flex flex-col items-center ${
            isRevealed ? 'intro-line-visible' : ''
          }`}
          style={{ transitionDelay: isRevealed ? '320ms' : '0ms' }}
        >
          <h1
            className="text-balance text-[clamp(2rem,7.8vw,3.9rem)] font-semibold uppercase leading-[1.1] tracking-[0.1em] text-[#122c4a]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {intro.groom.name}
          </h1>
          <p className="mt-3.5 max-w-[32rem] text-balance text-[clamp(1.24rem,4.6vw,1.48rem)] italic font-semibold leading-[1.42] tracking-[0.01em] text-[#102946]">
            {intro.groom.relation}
          </p>
        </div>

        {/* Flowing "&" separator — zero heavy lines */}
        <span
          className={`intro-line my-5 text-[clamp(3.6rem,12vw,5.4rem)] font-normal leading-[0.78] text-[#1d3f66] sm:my-7 ${
            isRevealed ? 'intro-line-visible' : ''
          }`}
          style={{
            fontFamily: 'var(--font-script)',
            transitionDelay: isRevealed ? '520ms' : '0ms',
          }}
          aria-hidden="true"
        >
          &amp;
        </span>

        {/* Bride */}
        <div
          className={`intro-line flex flex-col items-center ${
            isRevealed ? 'intro-line-visible' : ''
          }`}
          style={{ transitionDelay: isRevealed ? '680ms' : '0ms' }}
        >
          <h2
            className="text-[clamp(2.2rem,8.6vw,4.15rem)] font-semibold uppercase leading-[1.08] tracking-[0.11em] text-[#122c4a]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {intro.bride.name}
          </h2>
          <p className="mt-3.5 max-w-[32rem] text-balance text-[clamp(1.24rem,4.6vw,1.48rem)] italic font-semibold leading-[1.42] tracking-[0.01em] text-[#102946]">
            {intro.bride.relation}
          </p>
        </div>
      </div>

      {/* Minimalist animated scroll stem inviting guest softly into Section 2 */}
      <button
        type="button"
        onClick={onContinue}
        className={`absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-3 text-[#163354] transition-all duration-700 hover:text-[#0c223c] focus:outline-none ${
          isRevealed ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
        style={{ transitionDelay: isRevealed ? '1000ms' : '0ms' }}
      >
        <span
          className="text-[0.72rem] font-semibold uppercase tracking-[0.3em]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Scroll
        </span>
        <span className="scroll-stem h-10 w-[1.5px] bg-gradient-to-b from-[#142d4c] to-transparent" />
      </button>
    </section>
  );
}
