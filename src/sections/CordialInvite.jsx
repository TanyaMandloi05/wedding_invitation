import { weddingData } from '../data/wedding.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

/**
 * Sweet, intimate transitional invitation note sitting right between the
 * couple's introduction and the Scratch-to-Reveal heart.
 */
export function CordialInvite() {
  const { cordialInvite } = weddingData;
  const [ref, isVisible] = useScrollReveal({ threshold: 0.2 });

  return (
    <section
      id="invitation"
      className="relative z-[2] flex w-full flex-col items-center justify-center overflow-hidden px-6 py-24 text-center sm:px-10 sm:py-28"
      aria-label="Cordial wedding invitation message"
    >
      {/* Soft luminous pearl glow cradling the message */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[26rem] sm:w-[40rem]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(245, 240, 230, 0.62) 0%, rgba(247, 198, 199, 0.24) 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`reveal-item relative z-10 flex max-w-xl flex-col items-center ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <p
          className="text-[clamp(0.84rem,2.5vw,1rem)] font-semibold uppercase tracking-[0.34em] text-[#70564e]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {cordialInvite.eyebrow}
        </p>

        {/* Minimalist champagne-gold heart flanked by whisper-thin fade rules */}
        <div className="my-5 flex w-40 items-center justify-center gap-3 text-[#c58a8a]" aria-hidden="true">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#e2ceb0]/65" />
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
          </svg>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#e2ceb0]/65" />
        </div>

        <h2
          className="text-[clamp(3rem,11.2vw,4.5rem)] font-normal leading-[1.08] text-[#a86c6e]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {cordialInvite.title}
        </h2>

        <p className="mt-5 max-w-[32rem] text-balance text-[clamp(1.24rem,4.6vw,1.44rem)] italic font-semibold leading-[1.6] text-[#70564e]">
          {cordialInvite.message}
        </p>
      </div>
    </section>
  );
}
