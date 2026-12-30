import { useEffect, useState } from 'react';
import { weddingData } from '../data/wedding.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { DelicateFloralSprig } from '../components/ui/BotanicalArtwork.jsx';

function getTimeRemaining(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const diff = Math.max(0, targetMs - Date.now());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isComplete: diff <= 0 };
}

function pad(value) {
  return String(value).padStart(2, '0');
}

/**
 * Section 3 — Modern, borderless live wedding countdown to 2 March 2027.
 * Seamlessly extends the airy ivory & dusty-blue website atmosphere with
 * crisp tabular numerals and zero heavy card borders.
 */
export function Countdown() {
  const { countdown } = weddingData;
  const [time, setTime] = useState(() => getTimeRemaining(countdown.targetIso));
  const [headRef, headVisible] = useScrollReveal({ threshold: 0.14 });
  const [timerRef, timerVisible] = useScrollReveal({ threshold: 0.14 });
  const [noteRef, noteVisible] = useScrollReveal({ threshold: 0.14 });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(getTimeRemaining(countdown.targetIso));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [countdown.targetIso]);

  const units = [
    { label: 'Days', value: String(time.days) },
    { label: 'Hours', value: pad(time.hours) },
    { label: 'Minutes', value: pad(time.minutes) },
    { label: 'Seconds', value: pad(time.seconds) },
  ];

  return (
    <section
      id="countdown"
      className="relative flex min-h-[82dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-24 text-center sm:px-10 md:px-16"
      aria-label="Countdown to the wedding day"
    >
      {/* Delicate botanical sprig resting quietly on the upper-right margin */}
      <DelicateFloralSprig
        flip
        className="pointer-events-none absolute -right-14 top-10 w-52 opacity-55 sm:-right-8 sm:top-14 sm:w-64"
      />

      {/* Soft ambient luminous pearl halo behind the countdown */}
      <div
        className="glow-breathe pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[36rem] sm:w-[42rem]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255, 254, 251, 0.78) 0%, rgba(232, 240, 248, 0.25) 60%, transparent 100%)',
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
        <p
          className="text-[clamp(0.82rem,2.5vw,1rem)] font-semibold uppercase tracking-[0.32em] text-[#163354]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {countdown.eyebrow}
        </p>

        <h2
          className="mt-3 text-[clamp(2.85rem,10.5vw,4.35rem)] font-normal leading-[1.08] text-[#122c4a]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {time.isComplete ? countdown.completedTitle : countdown.title}
        </h2>
      </div>

      {/* Live borderless 4-column editorial countdown */}
      {!time.isComplete && (
        <div
          ref={timerRef}
          className={`reveal-item relative z-10 mt-12 grid w-full max-w-2xl grid-cols-4 items-center sm:mt-14 ${
            timerVisible ? 'reveal-visible' : ''
          }`}
          style={{ transitionDelay: '140ms' }}
          role="timer"
          aria-live="off"
        >
          {units.map((unit, idx) => (
            <div
              key={unit.label}
              className="relative flex flex-col items-center justify-center px-1 sm:px-4"
            >
              {/* Whisper-thin vertical fade divider between units */}
              {idx > 0 && (
                <span
                  className="pointer-events-none absolute left-0 top-1/2 h-12 w-[1px] -translate-y-1/2 bg-gradient-to-b from-transparent via-[#8ba3bd]/45 to-transparent sm:h-16"
                  aria-hidden="true"
                />
              )}

              <span
                className="tabular-nums text-[clamp(1.95rem,8.4vw,3.7rem)] font-semibold leading-none tracking-[0.04em] text-[#122c4a]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {unit.value}
              </span>
              <span className="mt-3 text-[clamp(0.95rem,3.3vw,1.1rem)] italic font-semibold tracking-[0.08em] text-[#102946]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Poetic closing message & subtle date echo */}
      <div
        ref={noteRef}
        className={`reveal-item relative z-10 mt-12 flex flex-col items-center gap-4 sm:mt-14 ${
          noteVisible ? 'reveal-visible' : ''
        }`}
        style={{ transitionDelay: '220ms' }}
      >
        <span className="h-1 w-1 rounded-full bg-[#7c97b3]/70" aria-hidden="true" />
        <p className="max-w-[28rem] text-balance text-[clamp(1.22rem,4.5vw,1.4rem)] italic font-semibold leading-[1.58] text-[#102946]">
          {time.isComplete ? countdown.completedMessage : countdown.message}
        </p>
      </div>
    </section>
  );
}
