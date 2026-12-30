import { weddingData } from '../data/wedding.js';

/**
 * Heartfelt, fresh closing footer — avoids repeating previous section details,
 * closing like the signature of a love letter with a classy designer credit.
 */
export function Footer({ onReplay }) {
  const { footer } = weddingData;

  return (
    <footer className="relative w-full overflow-hidden px-6 pb-10 pt-24 text-center sm:px-10 sm:pb-12 sm:pt-28">
      {/* Soft atmospheric dusty-blue tint grounding the bottom of the site */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 90% at 50% 100%, rgba(154, 178, 204, 0.34) 0%, rgba(212, 224, 236, 0.16) 52%, transparent 82%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        {/* Delicate minimal star crest */}
        <svg viewBox="0 0 140 24" className="mb-8 h-5 w-32 text-[#69839f]" aria-hidden="true">
          <line x1="6" y1="12" x2="54" y2="12" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
          <line x1="86" y1="12" x2="134" y2="12" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
          <path
            d="M 70 2 L 72.5 9.5 L 80 12 L 72.5 14.5 L 70 22 L 67.5 14.5 L 60 12 L 67.5 9.5 Z"
            fill="currentColor"
            opacity="0.82"
          />
        </svg>

        {/* Fresh emotional farewell — not repeating names/date/venue */}
        <h2
          className="text-[clamp(2.9rem,11vw,4.4rem)] font-normal leading-[1.08] text-[#122c4a]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {footer.heading}
        </h2>

        <p className="mt-4 max-w-[26rem] text-[clamp(1.1rem,3.6vw,1.26rem)] italic font-medium leading-relaxed text-[#1d3a5c]">
          {footer.farewell}
        </p>

        {/* Quiet Replay Opening link */}
        <button
          type="button"
          onClick={onReplay}
          className="mt-9 inline-flex cursor-pointer items-center gap-2 border-b border-[#1d3a5c]/55 pb-1 text-[0.74rem] font-semibold uppercase tracking-[0.26em] text-[#143050] transition hover:border-[#0c223c] hover:text-[#0c223c] focus:outline-none"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span>{footer.replayLabel}</span>
        </button>

        {/* Bottom signature bar: heartfelt dedication */}
        <div className="mt-16 flex w-full items-center justify-center border-t border-[#8ba3bd]/30 pt-7">
          <p className="inline-flex items-center gap-1.5 text-[0.98rem] italic text-[#3f5368]">
            <span>Created with</span>
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-[#5c7897]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
            </svg>
            <span>for {footer.coupleShort}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
