import { useEffect, useState } from 'react';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
// Verified: 1 March 2027 is Monday (index 1), 2 March 2027 is Tuesday (index 2), 31 days total.
const LEADING_EMPTY = 1;
const DAYS_IN_MONTH = 31;
const WEDDING_DAY = 2;

const CALENDAR_CELLS = [
  ...Array.from({ length: LEADING_EMPTY }, () => null),
  ...Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1),
];

/**
 * Hanging scroll calendar for March 2027 that unfurls right after the heart is scratched.
 * The swirling heart lives directly inside day "2"'s own cell so it ALWAYS locks
 * mathematically dead-center around "2" on every screen size and zoom level.
 */
export function SaveTheDateCalendar({ locationLabel = 'Bhopal' }) {
  const [unfurled, setUnfurled] = useState(false);
  const [heartSettled, setHeartSettled] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setUnfurled(true);
    });
    const settleTimer = window.setTimeout(() => {
      setHeartSettled(true);
    }, 2350);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
    };
  }, []);

  return (
    <div className="relative mx-auto mt-1 flex w-full max-w-[26rem] flex-col items-center sm:max-w-[30rem]">
      {/* Top brushed-silver scroll rod */}
      <div className="relative z-20 flex w-[106%] items-center" aria-hidden="true">
        <span
          className="h-3.5 w-3.5 shrink-0 rounded-full shadow-[0_3px_8px_rgba(24,44,68,0.28)]"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #f3f6fa 0%, #9db4cc 52%, #55708d 100%)',
          }}
        />
        <div
          className="h-2.5 flex-1 shadow-[0_5px_12px_rgba(22,42,66,0.22)]"
          style={{
            background: 'linear-gradient(180deg, #e7eef5 0%, #a8bdd3 36%, #6682a0 76%, #415c7a 100%)',
          }}
        />
        <span
          className="h-3.5 w-3.5 shrink-0 rounded-full shadow-[0_3px_8px_rgba(24,44,68,0.28)]"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #f3f6fa 0%, #9db4cc 52%, #55708d 100%)',
          }}
        />
      </div>

      {/* Unfurling compact landscape rectangle calendar body */}
      <div
        className="relative z-10 w-full overflow-hidden border-x border-white/80 bg-gradient-to-b from-[#fffdf9] via-[#f8f3eb] to-[#ede6da] px-5 pb-3.5 pt-3.5 shadow-[0_24px_56px_rgba(24,44,68,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] sm:px-7 sm:pb-4 sm:pt-4"
        style={{
          clipPath: unfurled ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
          transition: 'clip-path 950ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Subtle vertical inner stitched border */}
        <div
          className="pointer-events-none absolute inset-y-2.5 left-3 right-3 border-x border-dashed border-[#8ba3bd]/40"
          aria-hidden="true"
        />

        {/* Month & Year Header */}
        <div className="relative z-10 flex items-baseline justify-between border-b border-[#5c7897]/35 pb-1.5">
          <h3
            className="text-[clamp(1.95rem,7vw,2.3rem)] font-normal leading-none text-[#122c4a]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            March
          </h3>
          <span
            className="text-[0.95rem] font-semibold tracking-[0.2em] text-[#163354]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            2027
          </span>
        </div>

        {/* Weekday headers */}
        <div className="relative z-10 mt-2 grid grid-cols-7 border-b border-[#7c97b3]/25 pb-1 text-center">
          {WEEKDAYS.map((day) => (
            <span
              key={day}
              className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#456282]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {day}
            </span>
          ))}
        </div>

        {/* Calendar day grid — swirling heart anchored directly inside cell "2" */}
        <div className="relative z-10 mt-1.5 grid grid-cols-7 gap-y-0.5 text-center">
          {CALENDAR_CELLS.map((day, idx) => {
            if (day === null) {
              return <span key={`empty-${idx}`} aria-hidden="true" />;
            }
            const isWeddingDay = day === WEDDING_DAY;
            return (
              <span
                key={day}
                className={`relative mx-auto flex h-8 w-8 items-center justify-center rounded-full text-[1.06rem] leading-none tabular-nums transition-colors duration-500 sm:h-9 sm:w-9 sm:text-[1.12rem] ${
                  isWeddingDay
                    ? 'z-20 font-bold text-[#0c223c]'
                    : 'font-semibold text-[#2a4563]/85'
                }`}
              >
                <span className="relative z-10 -translate-y-[1px]">{day}</span>

                {isWeddingDay && unfurled && (
                  <span
                    className="calendar-heart-swirl pointer-events-none absolute left-1/2 top-1/2 z-0 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {heartSettled && (
                      <span className="calendar-heart-glow absolute h-9 w-9 rounded-full bg-[#6d90b5]/25" />
                    )}
                    <svg
                      viewBox="0 0 48 44"
                      className={`h-[2.55rem] w-[2.8rem] drop-shadow-[0_4px_10px_rgba(24,44,68,0.22)] sm:h-[2.75rem] sm:w-[3rem] ${
                        heartSettled ? 'calendar-heart-beat' : ''
                      }`}
                      fill={heartSettled ? 'rgba(139, 163, 189, 0.14)' : 'rgba(139, 163, 189, 0.24)'}
                    >
                      <path
                        d="M24 40.5 C22 39, 3.5 27, 3.5 14 C3.5 6.8, 9.5 3, 15.8 5.2 C19.5 6.5, 22.3 9.2, 24 12.6 C25.7 9.2, 28.5 6.5, 32.2 5.2 C38.5 3, 44.5 6.8, 44.5 14 C44.5 27, 26 39, 24 40.5 Z"
                        stroke="#1c3c60"
                        strokeWidth="2.1"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}
              </span>
            );
          })}
        </div>

        {/* Bottom date caption */}
        <p className="relative z-10 mt-2.5 border-t border-[#5c7897]/28 pt-2 text-[0.98rem] italic font-semibold tracking-[0.02em] text-[#102946]">
          Tuesday, 2 March 2027 &middot; {locationLabel}
        </p>
      </div>

      {/* Bottom brushed-silver scroll rod */}
      <div
        className="relative z-20 flex w-[106%] items-center"
        style={{
          opacity: unfurled ? 1 : 0.4,
          transition: 'opacity 700ms ease 200ms',
        }}
        aria-hidden="true"
      >
        <span
          className="h-3.5 w-3.5 shrink-0 rounded-full shadow-[0_3px_8px_rgba(24,44,68,0.28)]"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #f3f6fa 0%, #9db4cc 52%, #55708d 100%)',
          }}
        />
        <div
          className="h-2.5 flex-1 shadow-[0_6px_14px_rgba(22,42,66,0.22)]"
          style={{
            background: 'linear-gradient(180deg, #e7eef5 0%, #a8bdd3 36%, #6682a0 76%, #415c7a 100%)',
          }}
        />
        <span
          className="h-3.5 w-3.5 shrink-0 rounded-full shadow-[0_3px_8px_rgba(24,44,68,0.28)]"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #f3f6fa 0%, #9db4cc 52%, #55708d 100%)',
          }}
        />
      </div>
    </div>
  );
}
