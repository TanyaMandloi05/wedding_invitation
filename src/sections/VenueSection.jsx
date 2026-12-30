import { useState } from 'react';
import { weddingData } from '../data/wedding.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

/**
 * Section 5 — Integrated Destination & Live Google Map showcase.
 * Cleanly hides the default white popup card using iwloc=near and blends
 * the live functional map softly into our ivory & dusty-blue wedding palette.
 */
export function VenueSection() {
  const { venue } = weddingData;
  const [headRef, headVisible] = useScrollReveal({ threshold: 0.14 });
  const [suiteRef, suiteVisible] = useScrollReveal({ threshold: 0.1 });
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const fullText = `${venue.name}, ${venue.address}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="venue"
      className="relative flex w-full flex-col items-center overflow-hidden px-5 py-24 text-center sm:px-10 md:px-14"
      aria-label="Find your way to the wedding venue"
    >
      {/* Calm atmospheric dusty-blue glow behind the destination suite */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[36rem] sm:w-[58rem]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(168, 192, 218, 0.34) 0%, rgba(235, 241, 247, 0.18) 58%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Editorial Heading */}
      <div
        ref={headRef}
        className={`reveal-item relative z-10 flex flex-col items-center ${headVisible ? 'reveal-visible' : ''
          }`}
      >
        <p
          className="text-[clamp(0.88rem,2.7vw,1.04rem)] font-semibold uppercase tracking-[0.34em] text-[#163354]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {venue.eyebrow}
        </p>

        <h2
          className="mt-3 text-[clamp(3rem,11.2vw,4.7rem)] font-normal leading-[1.08] text-[#122c4a]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {venue.title}
        </h2>
      </div>

      {/* Unified softly rounded luxury destination + live map layout */}
      <div
        ref={suiteRef}
        className={`reveal-item relative z-10 mt-12 w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#ffffff]/84 via-[#f7f4ee]/80 to-[#e3ecf4]/78 shadow-[0_28px_72px_rgba(38,56,78,0.13),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md sm:mt-14 ${suiteVisible ? 'reveal-visible' : ''
          }`}
        style={{ transitionDelay: '120ms' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Venue details column */}
          <div className="flex flex-col items-center justify-center px-7 py-10 text-center sm:px-10 sm:py-12 md:col-span-5 md:items-start md:px-11 md:py-12 md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#e6eef6]/90 px-3.5 py-1.5 text-[#385370]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4f6d8c] shadow-[0_0_0_4px_rgba(95,123,153,0.22)]" />
              <span
                className="text-[0.68rem] font-semibold uppercase tracking-[0.22em]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {venue.city}
              </span>
            </div>

            <h3
              className="mt-6 text-[clamp(1.65rem,5.5vw,2.15rem)] font-semibold leading-[1.18] tracking-[0.04em] text-[#122c4a]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {venue.name}
            </h3>

            <p className="mt-3 text-[clamp(1.06rem,3.6vw,1.22rem)] italic font-medium leading-relaxed text-[#1d3a5c]">
              {venue.address}
            </p>

            <div className="mt-8 flex flex-nowrap items-center justify-center gap-2.5 md:justify-start">
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#516e8d] to-[#39516b] px-5 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#faf7f2] shadow-[0_12px_28px_rgba(42,62,84,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5c7b9b] hover:to-[#405b78] hover:shadow-[0_16px_32px_rgba(42,62,84,0.32)] active:translate-y-0 sm:px-6 sm:py-3.5 sm:text-[0.74rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-[#e2ecf6]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{venue.directionsLabel}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#8ba3bd]/50 bg-[#faf7f2]/90 px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#354f6b] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4f6c8a]/60 hover:bg-white focus:outline-none sm:px-5 sm:py-3.5 sm:text-[0.74rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {copied ? (
                    <path d="M20 6 9 17l-5-5" />
                  ) : (
                    <>
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </>
                  )}
                </svg>
                <span>{copied ? 'Copied' : venue.copyLabel}</span>
              </button>
            </div>
          </div>

          {/* Live functional Google Map with muted editorial tones & clean framing */}
          <div className="relative p-3 pt-0 sm:p-4 sm:pt-0 md:col-span-7 md:p-4 md:pl-0">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border border-[#8ba3bd]/35 bg-[#e6eef5] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6),0_12px_30px_rgba(40,60,82,0.12)] md:aspect-auto md:h-full md:min-h-[27rem]">
              <iframe
                title={`${venue.name}, ${venue.address}`}
                src={venue.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 brightness-[1.03] contrast-[0.94] saturate-[0.52] sepia-[0.06] hue-rotate-[-6deg] transition-all duration-500 group-hover:brightness-100 group-hover:contrast-100 group-hover:saturate-100 group-hover:sepia-0 group-hover:hue-rotate-0"
                allowFullScreen
              />
              {/* Soft dusty-blue inner vignette integrating the map seamlessly */}
              <div
                className="pointer-events-none absolute inset-0 rounded-[1.5rem]"
                style={{
                  boxShadow:
                    'inset 0 0 28px rgba(68, 96, 126, 0.16), inset 0 0 0 1px rgba(255, 255, 255, 0.58)',
                }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
