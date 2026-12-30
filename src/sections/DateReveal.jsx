import { useCallback, useMemo, useRef, useState } from 'react';
import { weddingData } from '../data/wedding.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import {
  downloadWeddingIcs,
  getGoogleCalendarUrl,
} from '../utils/calendar.js';
import { ScratchHeart } from '../components/ui/ScratchHeart.jsx';
import { SaveTheDateCalendar } from '../components/ui/SaveTheDateCalendar.jsx';
import { DelicateFloralSprig } from '../components/ui/BotanicalArtwork.jsx';

/**
 * Section 2 — Modern, seamless, borderless Date Reveal.
 * Flows organically out of Section 1 with soft dusty-blue atmospheric light,
 * delicate botanical accents, a jewel-sized silver-blue glitter heart, and
 * an elegant "Save the Date" calendar button once revealed.
 */
export function DateReveal({ resetKey = 0 }) {
  const [headRef, headVisible] = useScrollReveal({ threshold: 0.14 });
  const [heartRef, heartVisible] = useScrollReveal({ threshold: 0.12 });

  const [revealed, setRevealed] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [icsDownloaded, setIcsDownloaded] = useState(false);
  const revealedBlockRef = useRef(null);

  const { dateReveal, calendarEvent } = weddingData;
  const googleCalendarUrl = useMemo(
    () => getGoogleCalendarUrl(calendarEvent),
    [calendarEvent]
  );

  const handleRevealedChange = useCallback((state) => {
    setRevealed(state);
    if (state) {
      // Gently bring the unfurling March 2027 calendar into clear view
      window.setTimeout(() => {
        revealedBlockRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 260);
    } else {
      setCalendarOpen(false);
      setIcsDownloaded(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setRevealed(false);
    setCalendarOpen(false);
    setIcsDownloaded(false);
    setResetTrigger((prev) => prev + 1);
  }, []);

  const handleDownloadIcs = useCallback(() => {
    downloadWeddingIcs(calendarEvent);
    setIcsDownloaded(true);
  }, [calendarEvent]);

  return (
    <section
      id="date-reveal"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-24 text-center sm:px-10 md:px-16"
      aria-label="Scratch to reveal our special date"
    >
      {/* Delicate minimalist botanical sprig resting gently along the left edge */}
      <DelicateFloralSprig
        className="pointer-events-none absolute -left-16 top-1/2 w-52 -translate-y-1/2 rotate-12 opacity-45 sm:-left-10 sm:w-64"
      />

      {/* Subtle ambient glow softly anchoring the center */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[40rem] sm:w-[40rem]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255, 254, 251, 0.72) 0%, rgba(226, 236, 246, 0.25) 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Editorial header */}
      <div
        ref={headRef}
        className={`reveal-item relative z-10 flex flex-col items-center ${
          headVisible ? 'reveal-visible' : ''
        }`}
      >
        <p className="text-[clamp(1.24rem,4.6vw,1.44rem)] italic font-semibold tracking-[0.02em] text-[#102946]">
          {dateReveal.eyebrow}
        </p>

        <h2
          className="mt-2 text-[clamp(3.1rem,11.5vw,4.6rem)] font-normal leading-[1.05] text-[#122c4a]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {dateReveal.scriptTitle}
        </h2>

        <p
          className="mt-2 text-[clamp(0.88rem,2.7vw,1.04rem)] font-semibold uppercase tracking-[0.3em] text-[#163354]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {dateReveal.subtitle}
        </p>
      </div>

      {/* Scratch heart seamlessly replaced in-place by the March 2027 scroll calendar once revealed */}
      <div
        ref={heartRef}
        className={`reveal-item relative z-10 mt-10 w-full sm:mt-12 ${
          heartVisible ? 'reveal-visible' : ''
        }`}
        style={{ transitionDelay: '160ms' }}
      >
        {!revealed ? (
          <ScratchHeart
            key={`${resetKey}-${resetTrigger}`}
            dayMonth="2 MARCH"
            year="2027"
            onRevealedChange={handleRevealedChange}
          />
        ) : (
          <div ref={revealedBlockRef} className="date-bloom flex w-full flex-col items-center">
            <SaveTheDateCalendar
              key={`cal-${resetKey}-${resetTrigger}`}
              locationLabel="Bhopal"
            />
          </div>
        )}
      </div>

      {/* Minimalist interaction cue -> post-reveal keepsake + Save the Date */}
      <div className="relative z-10 mt-7 flex min-h-[6rem] flex-col items-center justify-start gap-3">
        {!revealed ? (
          <p className="max-w-[22rem] text-balance text-[clamp(1.18rem,4.2vw,1.34rem)] italic font-semibold text-[#102946]">
            {dateReveal.hint}
          </p>
        ) : (
          <div className="date-bloom flex w-full flex-col items-center gap-3">
            <p className="max-w-[24rem] text-balance text-[clamp(1.18rem,4.2vw,1.34rem)] italic font-semibold text-[#102946]">
              {dateReveal.revealedMessage}
            </p>

            {/* Primary Save the Date button */}
            <button
              type="button"
              onClick={() => setCalendarOpen((prev) => !prev)}
              aria-expanded={calendarOpen}
              className="mt-2 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#5f7b99]/35 bg-gradient-to-b from-[#55718f] to-[#3f5873] px-7 py-3 text-[0.76rem] font-medium uppercase tracking-[0.24em] text-[#faf7f2] shadow-[0_10px_26px_rgba(44,64,86,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5f7c9b] hover:to-[#466280] hover:shadow-[0_14px_30px_rgba(44,64,86,0.28)] active:translate-y-0 focus:outline-none sm:px-8 sm:py-3.5 sm:text-[0.8rem]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-[#e5eef7]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="18" rx="2.5" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <path d="M12 14.5l.8 1.5 1.7.2-1.2 1.2.3 1.7-1.6-.8-1.6.8.3-1.7-1.2-1.2 1.7-.2z" fill="currentColor" stroke="none" />
              </svg>
              <span>{dateReveal.saveButtonLabel}</span>
            </button>

            {/* Elegant calendar choice links with built-in reminders */}
            {calendarOpen && (
              <div className="mt-1 flex flex-col items-center gap-2.5">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#8ba3bd]/45 bg-[#faf7f2]/85 px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#2e4660] shadow-sm backdrop-blur-sm transition hover:border-[#435d78]/60 hover:bg-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Google Calendar
                  </a>
                  <button
                    type="button"
                    onClick={handleDownloadIcs}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#8ba3bd]/45 bg-[#faf7f2]/85 px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#2e4660] shadow-sm backdrop-blur-sm transition hover:border-[#435d78]/60 hover:bg-white focus:outline-none"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Apple / Outlook (.ics)
                  </button>
                </div>
                <p className="text-[0.88rem] italic text-[#5c6f82]">
                  {icsDownloaded
                    ? 'Calendar file downloaded — tap to add with reminders.'
                    : 'Includes automatic reminders 1 week & 1 day before.'}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={handleReset}
              className="mt-2 cursor-pointer border-b border-[#5b7694]/45 pb-0.5 text-[0.7rem] uppercase tracking-[0.26em] text-[#4c6784] transition hover:border-[#223447] hover:text-[#223447] focus:outline-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {dateReveal.resetLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
