import { useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/wedding.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

/**
 * Section 5 — Couture, integrated Destination & Live Map showcase.
 */
export function VenueSection() {
  const { venue } = weddingData;
  const [headRef, headVisible] = useScrollReveal({ threshold: 0.14 });
  const [suiteRef, suiteVisible] = useScrollReveal({ threshold: 0.04 });
  const [copied, setCopied] = useState(false);
  const [mapKey, setMapKey] = useState(0);
  const mapFrameBoxRef = useRef(null);

  // Re-initialize Google Maps cleanly whenever the map container's real width changes
  // (fixes partial-tile clipping when resizing Chrome DevTools or rotating a phone)
  useEffect(() => {
    const el = mapFrameBoxRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let lastWidth = Math.round(el.getBoundingClientRect().width);
    let timer = null;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const nextWidth = Math.round(el.getBoundingClientRect().width);
        if (nextWidth > 0 && Math.abs(nextWidth - lastWidth) > 16) {
          lastWidth = nextWidth;
          setMapKey((k) => k + 1);
        }
      }, 240);
    });
    ro.observe(el);
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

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

      {/* Open editorial destination flow on mobile; unified luxury 2-col suite on desktop */}
      {/* Note: iframe mounts ONLY once visible & sits without opacity/transform fade so Google Maps always renders 100% full width */}
      <div
        ref={suiteRef}
        className="relative z-10 mt-8 w-full max-w-5xl sm:mt-12 md:rounded-[2rem] md:border md:border-white/85 md:bg-gradient-to-br md:from-[#ffffff]/94 md:via-[#f5f8fc]/92 md:to-[#dfeaf4]/90 md:shadow-[0_28px_72px_rgba(38,56,78,0.14),inset_0_1px_0_rgba(255,255,255,0.95)]"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-0">
          {/* Venue details column */}
          <div className="flex flex-col items-center justify-center px-2 py-1 text-center sm:px-8 md:col-span-5 md:items-start md:px-11 md:py-11 md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-3.5 py-1.5 text-[#1f3b5b] shadow-sm backdrop-blur-sm md:border-0 md:bg-[#e6eef6]/90 md:shadow-none">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3f5f82] shadow-[0_0_0_4px_rgba(95,123,153,0.22)]" />
              <span
                className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] sm:text-[0.68rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {venue.city}
              </span>
            </div>

            <h3
              className="mt-4 max-w-[20rem] text-balance text-[clamp(1.32rem,4.9vw,2rem)] font-semibold leading-[1.2] tracking-[0.04em] text-[#102844] md:mt-5 md:max-w-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {venue.name}
            </h3>

            <p className="mt-2.5 max-w-[22rem] text-balance text-[clamp(1.12rem,4.1vw,1.32rem)] italic font-semibold leading-[1.48] text-[#102946] md:mt-3 md:max-w-none">
              {venue.address}
            </p>

            <div className="mt-5 flex w-full flex-nowrap items-center justify-center gap-2 md:mt-7 md:justify-start">
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-[#516e8d] to-[#39516b] px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-[#faf7f2] shadow-[0_12px_28px_rgba(42,62,84,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5c7b9b] hover:to-[#405b78] hover:shadow-[0_16px_32px_rgba(42,62,84,0.32)] active:translate-y-0 sm:gap-2 sm:px-6 sm:py-3.5 sm:text-[0.74rem] sm:tracking-[0.18em]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 shrink-0 text-[#e2ecf6] sm:h-4 sm:w-4"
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
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#8ba3bd]/50 bg-white/92 px-3.5 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-[#354f6b] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4f6c8a]/60 hover:bg-white focus:outline-none sm:gap-2 sm:px-5 sm:py-3.5 sm:text-[0.74rem] sm:tracking-[0.16em]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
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

          {/* Live functional Google Map — compact sleek landscape frame on mobile, full-height on desktop */}
          <div className="relative md:col-span-7 md:p-4 md:pl-0">
            <div
              ref={mapFrameBoxRef}
              className="relative h-[215px] w-full overflow-hidden rounded-[1.5rem] border-[3px] border-white/90 bg-[#e6eef5] shadow-[0_18px_44px_rgba(24,44,68,0.18)] sm:h-[270px] md:h-full md:min-h-[25.5rem] md:border md:border-[#8ba3bd]/35 md:shadow-[0_12px_30px_rgba(40,60,82,0.12)]"
            >
              {suiteVisible && (
                <iframe
                  key={mapKey}
                  title={`${venue.name}, ${venue.address}`}
                  src={venue.embedUrl}
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    border: 0,
                    display: 'block',
                  }}
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
