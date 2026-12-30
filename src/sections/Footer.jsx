import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/wedding.js';

const CONFETTI_COLORS = ['#244162', '#3f6288', '#6e90b5', '#eef4fa', '#d8e6f4', '#ffffff'];

/**
 * Heartfelt, interactive closing footer — lets guests release a dreamy,
 * lightweight shower of floating hearts & sparkles, replay the opening,
 * jump back to top, and email or copy the inquiry address cleanly.
 */
export function Footer({ onReplay }) {
  const { footer } = weddingData;
  const [particles, setParticles] = useState([]);
  const [crestPop, setCrestPop] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const idRef = useRef(0);
  const timeoutsRef = useRef([]);
  const footerRef = useRef(null);

  useEffect(() => {
    const timers = timeoutsRef.current;
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const triggerShower = useCallback(() => {
    setCrestPop(true);
    const popTid = window.setTimeout(() => setCrestPop(false), 360);
    timeoutsRef.current.push(popTid);

    const batchId = ++idRef.current;
    const count = 20;
    const batch = Array.from({ length: count }, (_, i) => {
      const isStar = i % 4 === 0;
      const leftPct = 10 + Math.random() * 80;
      const swayX = (Math.random() - 0.5) * 180;
      const riseVh = -(74 + Math.random() * 26); // soar nearly to top of screen
      return {
        id: `${batchId}-${i}`,
        type: isStar ? 'star' : 'heart',
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: isStar ? 20 + Math.random() * 10 : 24 + Math.random() * 16,
        left: `${leftPct}%`,
        dx: `${Math.round(swayX)}px`,
        dy: `${Math.round(riseVh)}vh`,
        rot: `${Math.round((Math.random() - 0.5) * 70)}deg`,
        delay: `${Math.round(Math.random() * 340)}ms`,
        duration: `${2400 + Math.round(Math.random() * 950)}ms`,
      };
    });

    // Pure lightweight client-side visual animation (no database/state bloat)
    setParticles(batch);

    const cleanTid = window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !p.id.startsWith(`${batchId}-`)));
    }, 3900);
    timeoutsRef.current.push(cleanTid);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('codekiyaa@gmail.com');
      setCopiedEmail(true);
      const t = window.setTimeout(() => setCopiedEmail(false), 2000);
      timeoutsRef.current.push(t);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full overflow-hidden px-4 pb-12 pt-24 text-center sm:px-10 sm:pb-14 sm:pt-28"
    >
      {/* Soft atmospheric dusty-blue tint grounding the bottom of the site */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 90% at 50% 100%, rgba(144, 170, 198, 0.36) 0%, rgba(212, 224, 236, 0.16) 52%, transparent 82%)',
        }}
        aria-hidden="true"
      />

      {/* Full-viewport dreamy heart & sparkle shower rising all the way to the top */}
      {particles.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden="true">
          {particles.map((p) => (
            <svg
              key={p.id}
              viewBox="0 0 24 24"
              className="footer-confetti-burst fixed bottom-8"
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                color: p.color,
                animationDelay: p.delay,
                animationDuration: p.duration,
                '--fx': p.dx,
                '--fy': p.dy,
                '--frot': p.rot,
                filter: 'drop-shadow(0 6px 14px rgba(18, 44, 74, 0.28))',
              }}
              fill="currentColor"
            >
              {p.type === 'star' ? (
                <path d="M12 2l2.1 6.9L21 11l-6.9 2.1L12 20l-2.1-6.9L3 11l6.9-2.1L12 2Z" />
              ) : (
                <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
              )}
            </svg>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        {/* Bespoke dusty-blue & navy wax-seal monogram crest with subtle orbiting starlight halo */}
        <div className="relative mb-7 flex items-center justify-center">
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#2e4b6c]/45 sm:w-20" aria-hidden="true" />

          <div className="relative mx-4 flex h-[6.25rem] w-[6.25rem] items-center justify-center">
            {/* Whisper-slow rotating pearl-silver celestial ring */}
            <svg
              viewBox="0 0 100 100"
              className="footer-seal-orbit pointer-events-none absolute inset-0 h-full w-full text-[#eef4fa]"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="45.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeDasharray="2.5 5.5"
                opacity="0.72"
              />
              <path
                d="M50 0.5 L51.6 4.2 L55.3 5.8 L51.6 7.4 L50 11.1 L48.4 7.4 L44.7 5.8 L48.4 4.2 Z"
                fill="currentColor"
                opacity="0.95"
              />
              <path
                d="M50 88.9 L51.3 92 L54.4 93.3 L51.3 94.6 L50 97.7 L48.7 94.6 L45.6 93.3 L48.7 92 Z"
                fill="#dbe8f5"
                opacity="0.88"
              />
              <circle cx="4.5" cy="50" r="1.8" fill="currentColor" opacity="0.82" />
              <circle cx="95.5" cy="50" r="1.8" fill="currentColor" opacity="0.82" />
            </svg>

            <button
              type="button"
              onClick={triggerShower}
              title="Tap for a shower of hearts!"
              aria-label="Release a shower of hearts"
              className={`group relative flex h-[4.9rem] w-[4.9rem] cursor-pointer items-center justify-center rounded-full transition-transform duration-300 hover:scale-106 active:scale-95 focus:outline-none ${
                crestPop ? 'scale-112' : ''
              }`}
            >
              {/* Perfectly round dusty-blue & navy velvet crest SVG */}
              <svg
                viewBox="0 0 80 80"
                className="absolute inset-0 h-full w-full drop-shadow-[0_12px_24px_rgba(18,44,74,0.3)]"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="footerSealBlue" cx="35%" cy="28%" r="72%">
                    <stop offset="0%" stopColor="#7799bd" />
                    <stop offset="48%" stopColor="#416388" />
                    <stop offset="100%" stopColor="#1b3554" />
                  </radialGradient>
                </defs>
                <circle
                  cx="40"
                  cy="40"
                  r="36.5"
                  fill="url(#footerSealBlue)"
                  stroke="rgba(250, 247, 242, 0.9)"
                  strokeWidth="1.6"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="30.5"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.34)"
                  strokeWidth="1"
                />
                <path
                  d="M24 22c4-5 10.5-8.5 17.5-8"
                  stroke="rgba(255, 255, 255, 0.45)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>

              {/* Perfectly centered A & R monogram inside the inner ring + tiny pearl heart */}
              <span
                className="relative z-10 -mt-1.5 whitespace-nowrap text-[1.08rem] font-normal leading-none text-[#faf7f2] drop-shadow-[0_1px_2px_rgba(12,30,52,0.5)] transition-transform duration-300 group-hover:scale-105"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                A&thinsp;&amp;&thinsp;R
              </span>
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute bottom-[0.68rem] left-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 text-[#e6eff7]/90"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
              </svg>
            </button>
          </div>

          <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#2e4b6c]/45 sm:w-20" aria-hidden="true" />
        </div>

        {/* Emotional farewell heading */}
        <h2
          className="text-[clamp(2.9rem,11vw,4.4rem)] font-normal leading-[1.08] text-[#122c4a]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {footer.heading}
        </h2>

        <p className="mt-4 max-w-[28rem] text-balance text-[clamp(1.22rem,4.5vw,1.4rem)] italic font-semibold leading-[1.58] text-[#102946]">
          {footer.farewell}
        </p>

        {/* Primary interactive action row — clean single line on mobile & desktop */}
        <div className="mt-8 flex flex-nowrap items-center justify-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={triggerShower}
            className="blessing-gold-cta inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-[#faf7f2] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 focus:outline-none sm:gap-2 sm:px-6 sm:text-[0.76rem] sm:tracking-[0.18em]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-[#e9f2fa] sm:h-4 sm:w-4" fill="currentColor" aria-hidden="true">
              <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
            </svg>
            <span>Shower Love</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/90 bg-white/85 px-3 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.09em] text-[#122c4a] shadow-[0_6px_18px_rgba(24,44,68,0.1)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus:outline-none sm:gap-2 sm:px-5 sm:text-[0.74rem] sm:tracking-[0.18em]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>{footer.replayLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/90 bg-white/85 text-[#122c4a] shadow-[0_6px_18px_rgba(24,44,68,0.1)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus:outline-none sm:h-10 sm:w-10"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>

        {/* Bottom signature bar: dark crisp dedication + stacked inquiry & crisp Copy pill */}
        <div className="mt-14 flex w-full flex-col items-center justify-center gap-3.5 border-t border-[#2c4a6b]/35 pt-7">
          <p className="inline-flex items-center gap-1.5 text-[1.14rem] italic font-semibold text-[#0e2642]">
            <span>Created with</span>
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[#1e3d61]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
            </svg>
            <span>for {footer.coupleShort}</span>
          </p>

          <div className="flex flex-col items-center gap-2.5">
            <span className="text-[1rem] italic font-semibold text-[#163354]">
              Want an interactive invite like this?
            </span>

            <div className="inline-flex h-10 items-center gap-2.5 rounded-full border border-white/90 bg-white/86 pl-4 pr-1.5 shadow-[0_6px_18px_rgba(24,44,68,0.1)] backdrop-blur-sm">
              <a
                href="mailto:codekiyaa@gmail.com?subject=Interactive%20Wedding%20Invitation%20Inquiry"
                className="inline-flex items-center gap-1.5 text-[0.96rem] not-italic font-semibold leading-none tracking-[0.01em] text-[#0c223c] transition hover:text-[#2c537f]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <span>codekiyaa@gmail.com</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                aria-label="Copy codekiyaa@gmail.com"
                className="inline-flex h-7 cursor-pointer items-center justify-center rounded-full bg-[#2c4a6b] px-3.5 text-[0.66rem] font-semibold uppercase leading-none tracking-[0.12em] text-[#faf7f2] shadow-sm transition hover:bg-[#3b5e85] active:scale-95 focus:outline-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {copiedEmail ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
