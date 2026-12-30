import { useId, useState } from 'react';
import { weddingData } from '../data/wedding.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { getTimedEventCalendarUrl } from '../utils/calendar.js';

const TABS = [
  { id: 'all', label: 'All Events' },
  { id: 'day1', label: '1 March' },
  { id: 'day2', label: '2 March' },
];

/**
 * Refined bespoke vector crest sitting at the top center of each royal scroll.
 */
function ScrollCrest({ id, isFeatured }) {
  const stroke = isFeatured ? '#a86c6e' : '#70564e';
  const accent = isFeatured ? '#c58a8a' : '#d9c9b6';

  if (id === 'haldi') {
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
        {/* Soft sunlit lotus bloom */}
        <path d="M32 10 L32 16 M18 16 L22 20 M46 16 L42 20 M12 30 L17 30 M52 30 L47 30" stroke={accent} strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
        <path d="M32 22 C26 28, 25 38, 32 45 C39 38, 38 28, 32 22 Z" fill="rgba(247,198,199,0.34)" stroke={stroke} strokeWidth="1.4" />
        <path d="M32 45 C22 43, 17 35, 19 26 C26 29, 29 36, 32 45 Z" fill="rgba(232,215,185,0.32)" stroke={stroke} strokeWidth="1.3" />
        <path d="M32 45 C42 43, 47 35, 45 26 C38 29, 35 36, 32 45 Z" fill="rgba(232,215,185,0.32)" stroke={stroke} strokeWidth="1.3" />
        <path d="M18 46 Q32 52, 46 46" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'dj-night') {
    return (
      <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
        {/* Crescent starlight & musical notes */}
        <path d="M24 44 V21 L44 16 V39" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 27 L44 22" stroke={accent} strokeWidth="1.3" />
        <circle cx="19.5" cy="44" r="5" fill="rgba(247,198,199,0.34)" stroke={stroke} strokeWidth="1.5" />
        <circle cx="39.5" cy="39" r="5" fill="rgba(247,198,199,0.34)" stroke={stroke} strokeWidth="1.5" />
        <path d="M48 10 L49.4 13.6 L53 15 L49.4 16.4 L48 20 L46.6 16.4 L43 15 L46.6 13.6 Z" fill={accent} />
        <path d="M14 14 L15 16.5 L17.5 17.5 L15 18.5 L14 21 L13 18.5 L10.5 17.5 L13 16.5 Z" fill={accent} opacity="0.75" />
      </svg>
    );
  }

  if (id === 'shadi') {
    return (
      <svg viewBox="0 0 64 64" className="h-[60px] w-[60px]" fill="none" aria-hidden="true">
        {/* Ornate royal mandap pavilion arch */}
        <path d="M14 52 H50" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M18 52 V30 M46 52 V30 M24 52 V32 M40 52 V32" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M14 30 H50" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M18 30 C18 20, 26 16, 32 10 C38 16, 46 20, 46 30 Z" fill="rgba(247,198,199,0.3)" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M24 34 C28 28, 36 28, 40 34" stroke={accent} strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="32" cy="8" r="2" fill={stroke} />
        {/* Delicate kalash / flame inside arch */}
        <path d="M32 39 C30 41, 30 45, 32 47 C34 45, 34 41, 32 39 Z" fill={accent} opacity="0.9" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
      {/* Minimal clinking coupe glasses & shimmer */}
      <path d="M17 20 H30 L27.5 31 C26.6 34.5, 20.4 34.5, 19.5 31 Z" fill="rgba(247,198,199,0.28)" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M23.5 33.5 V48 M18.5 48 H28.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M34 20 H47 L44.5 31 C43.6 34.5, 37.4 34.5, 36.5 31 Z" fill="rgba(247,198,199,0.28)" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M40.5 33.5 V48 M35.5 48 H45.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M32 9 L33.2 12.2 L36.5 13.5 L33.2 14.8 L32 18 L30.8 14.8 L27.5 13.5 L30.8 12.2 Z" fill={accent} />
    </svg>
  );
}

/**
 * Single hanging royal scroll banner inspired by the user's video reference,
 * crafted in our ivory, pearl-white, brushed-silver & dusty-blue palette.
 */
function CelebrationScroll({ event, venueAddress, index = 0 }) {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, '');
  const [ref, isVisible] = useScrollReveal({ threshold: 0.16, rootMargin: '0px 0px -60px 0px' });
  const isFeatured = Boolean(event.featured);
  const calendarUrl = getTimedEventCalendarUrl(event, venueAddress);
  const delayMs = Math.min(index * 320, 960);

  return (
    <article
      ref={ref}
      className="relative mx-auto flex h-full w-full max-w-[23.5rem] flex-col items-center sm:max-w-[26rem]"
    >
      {/* ─── TOP BRUSHED SILVER-PEWTER SCROLL ROD WITH FINIALS ─── */}
      <div
        className="relative z-20 flex w-[108%] items-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(-10px)',
          transition: `opacity 750ms ease ${delayMs}ms, transform 900ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        }}
      >
        {/* Left spherical finial */}
        <span
          className="h-4 w-4 shrink-0 rounded-full shadow-[0_3px_8px_rgba(142,102,96,0.28)]"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, #fcf9f4 0%, #e8d7b9 52%, #c9b193 100%)',
          }}
          aria-hidden="true"
        />
        {/* Cylindrical brushed champagne-gold rod */}
        <div
          className="h-2.5 flex-1 shadow-[0_6px_14px_rgba(142,102,96,0.22)]"
          style={{
            background:
              'linear-gradient(180deg, #f5f0e6 0%, #e8d7b9 38%, #e2ceb0 78%, #b89f82 100%)',
          }}
          aria-hidden="true"
        />
        {/* Right spherical finial */}
        <span
          className="h-4 w-4 shrink-0 rounded-full shadow-[0_3px_8px_rgba(142,102,96,0.28)]"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, #fcf9f4 0%, #e8d7b9 52%, #c9b193 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* ─── SLOW CURTAIN-WIPE IVORY PARCHMENT BANNER (NO TEXT SQUISHING) ─── */}
      <div
        className="relative z-10 w-[96%] flex-1"
        style={{
          clipPath: isVisible ? 'inset(0 0 -10% 0)' : 'inset(0 0 100% 0)',
          WebkitClipPath: isVisible ? 'inset(0 0 -10% 0)' : 'inset(0 0 100% 0)',
          opacity: isVisible ? 1 : 0.15,
          transition: `clip-path 1950ms cubic-bezier(0.25, 0.08, 0.25, 1) ${delayMs + 200}ms, -webkit-clip-path 1950ms cubic-bezier(0.25, 0.08, 0.25, 1) ${delayMs + 200}ms, opacity 700ms ease ${delayMs + 160}ms`,
          filter: isFeatured
            ? 'drop-shadow(0 24px 36px rgba(142, 102, 96, 0.22))'
            : 'drop-shadow(0 18px 28px rgba(142, 102, 96, 0.15))',
        }}
      >
        <div
          className="relative flex h-full min-h-[26rem] flex-col items-center justify-between px-7 pb-18 pt-9 text-center sm:min-h-[27.5rem] sm:px-9 sm:pb-20 sm:pt-11"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)',
            background: isFeatured
              ? 'linear-gradient(180deg, #f7d9d8 0%, #fcf9f4 16%, #f9f2ec 68%, #f7d4d5 100%)'
              : 'linear-gradient(180deg, #f7e6e2 0%, #fcf9f4 14%, #f5f0e6 70%, #f7dcda 100%)',
          }}
        >
          {/* Soft shadow directly under the top scroll rod */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-6"
            style={{
              background:
                'linear-gradient(180deg, rgba(122, 82, 76, 0.16) 0%, rgba(122, 82, 76, 0) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Subtle vertical dashed gold tailoring stitching along left & right edges */}
          <span
            className="pointer-events-none absolute bottom-[16%] left-3.5 top-3 w-0 border-l border-dashed border-[#d9c9b6]/55"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-[16%] right-3.5 top-3 w-0 border-l border-dashed border-[#d9c9b6]/55"
            aria-hidden="true"
          />

          {/* Main centered content block */}
          <div className="flex flex-col items-center">
            {/* Bespoke crest illustration */}
            <ScrollCrest id={event.id} isFeatured={isFeatured} />

            {/* Event title in Alex Brush cursive (single balanced line) */}
            <h3
              className="mt-3 whitespace-nowrap text-[clamp(2.2rem,7.8vw,2.9rem)] font-normal leading-[1.12] text-[#a86c6e]"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {event.title}
            </h3>

            {/* Prominent readable date & time */}
            <p
              className="mt-2.5 text-[clamp(0.84rem,2.9vw,0.96rem)] font-semibold uppercase tracking-[0.18em] text-[#70564e]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {event.date} &middot; {event.time}
            </p>

            {/* Subtle thin divider */}
            <span
              className="my-4 h-[1px] w-14 bg-gradient-to-r from-transparent via-[#e2ceb0]/65 to-transparent"
              aria-hidden="true"
            />

            {/* Warm description */}
            <p className="max-w-[20rem] text-balance text-[clamp(1.18rem,4.2vw,1.3rem)] italic font-semibold leading-[1.54] text-[#70564e]">
              {event.description}
            </p>
          </div>

          {/* Underlined Add to Calendar action aligned cleanly across every scroll */}
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block border-b border-[#c58a8a]/65 pb-0.5 text-[0.74rem] font-semibold uppercase tracking-[0.2em] text-[#5a423a] transition hover:border-[#5a423a] hover:text-[#5a423a]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Add to Calendar
          </a>
        </div>
      </div>

      {/* ─── HANGING SILKY BLUSH-ROSE & GOLD TASSEL AT BOTTOM POINT ─── */}
      <div
        className="relative z-20 -mt-1 flex flex-col items-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(-18px)',
          transition: `opacity 650ms ease ${delayMs + 1650}ms, transform 850ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs + 1600}ms`,
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 46" className="h-11 w-7 drop-shadow-[0_4px_6px_rgba(142,102,96,0.22)]">
          {/* Hanging cord */}
          <line x1="14" y1="0" x2="14" y2="12" stroke="#c58a8a" strokeWidth="1.8" />
          {/* Knot collar */}
          <ellipse cx="14" cy="14" rx="4.2" ry="3.2" fill="#c58a8a" />
          <rect x="10.5" y="16" width="7" height="3.2" rx="1.4" fill="#e8d7b9" />
          {/* Silky fringe strands */}
          <path
            d="M11 19 L5.5 42 L9 44 L14 42 L19 44 L22.5 42 L17 19 Z"
            fill={`url(#tassel-grad-${safeId})`}
          />
          <defs>
            <linearGradient id={`tassel-grad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f7c6c7" />
              <stop offset="50%" stopColor="#d99e9e" />
              <stop offset="100%" stopColor="#b07476" />
            </linearGradient>
          </defs>
          <path
            d="M12.5 20 L10 42 M14 20 V41 M15.5 20 L18 42"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="0.9"
          />
        </svg>
      </div>
    </article>
  );
}

/**
 * Section 4 — Royal Hanging Scroll Banners for The Celebrations.
 * Matches the unfurling scroll aesthetic from the user's video reference
 * inside our ivory, silver, and dusty-blue theme, with interactive Day Tabs.
 */
export function EventsTimeline() {
  const { celebrations, venue } = weddingData;
  const [activeTab, setActiveTab] = useState('all');
  const [headRef, headVisible] = useScrollReveal({ threshold: 0.14 });

  const visibleEvents =
    activeTab === 'all'
      ? celebrations.events
      : celebrations.events.filter((ev) => ev.dayKey === activeTab);

  return (
    <section
      id="celebrations"
      className="relative flex w-full flex-col items-center overflow-hidden px-5 py-24 text-center sm:px-10 md:px-14"
      aria-label="Wedding celebrations schedule"
    >
      {/* Header */}
      <div
        ref={headRef}
        className={`reveal-item relative z-10 flex flex-col items-center ${
          headVisible ? 'reveal-visible' : ''
        }`}
      >
        <p
          className="text-[clamp(0.88rem,2.7vw,1.06rem)] font-semibold uppercase tracking-[0.32em] text-[#70564e]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {celebrations.eyebrow}
        </p>

        <h2
          className="mt-2.5 text-[clamp(3.15rem,11.5vw,4.7rem)] font-normal leading-[1.06] text-[#a86c6e]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {celebrations.title}
        </h2>

        {/* Interactive Day Filter Switcher — strictly single-line even on narrow phones */}
        <div
          className="mt-8 inline-flex max-w-full flex-nowrap items-center gap-1 rounded-full bg-[#fcf9f4]/72 p-1 shadow-[0_8px_24px_rgba(142,102,96,0.1)] backdrop-blur-md sm:p-1.5"
          role="tablist"
          aria-label="Filter celebrations by day"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.1em] transition-all duration-300 focus:outline-none sm:px-6 sm:text-[0.84rem] sm:tracking-[0.16em] ${
                  isActive
                    ? 'blessing-gold-cta text-[#f5f0e6]'
                    : 'text-[#5a423a] hover:text-[#5a423a]'
                }`}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hanging Royal Scrolls */}
      <div
        key={activeTab}
        className={`relative z-10 mt-14 grid w-full items-stretch gap-y-14 sm:mt-16 sm:gap-x-14 sm:gap-y-16 ${
          visibleEvents.length === 1
            ? 'max-w-md grid-cols-1'
            : 'max-w-[58rem] grid-cols-1 md:grid-cols-2'
        }`}
      >
        {visibleEvents.map((event, index) => (
          <CelebrationScroll
            key={event.id}
            event={event}
            index={index}
            venueAddress={`${venue.name}, ${venue.address}`}
          />
        ))}
      </div>
    </section>
  );
}
