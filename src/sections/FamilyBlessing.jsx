import { useId } from 'react';
import { weddingData } from '../data/wedding.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { CornflowerBlossom } from '../components/ui/BotanicalArtwork.jsx';
import { CornerFiligree } from '../components/ui/EmbossedOrnament.jsx';

/**
 * Section 2 — Family Blessing & Save the Date.
 * Continues the European embossed ivory cotton & dusty-blue cornflower
 * stationery theme seamlessly below the revealed opening cover.
 */
export function FamilyBlessing() {
  const reactId = useId();
  const safeId = reactId.replace(/:/g, '');
  const [introRef, introVisible] = useScrollReveal({ threshold: 0.14 });
  const [monogramRef, monogramVisible] = useScrollReveal({ threshold: 0.18 });
  const [familiesRef, familiesVisible] = useScrollReveal({ threshold: 0.16 });
  const [dateRef, dateVisible] = useScrollReveal({ threshold: 0.16 });

  const { couple, blessing, families, saveTheDate } = weddingData;

  return (
    <section
      id="blessing"
      className="relative overflow-hidden bg-[#f6f1e9] px-5 py-16 text-center sm:px-7 sm:py-20"
      aria-label="Family blessing and invitation message"
    >
      {/* Subtle seamless gradient blending down from the dusty-blue watercolor cover */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28"
        style={{
          background:
            'linear-gradient(180deg, rgba(205, 214, 224, 0.75) 0%, rgba(235, 232, 225, 0.38) 52%, rgba(246, 241, 233, 0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Fine cotton rag paper fiber texture */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-75" aria-hidden="true">
        <defs>
          <filter id={`blessing-grain-${safeId}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.56  0 0 0 0 0.50  0 0 0 0 0.42  0 0 0 0.048 0"
            />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter={`url(#blessing-grain-${safeId})`} />
      </svg>

      {/* Delicate embossed cornflower sprig peeking softly from top-right edge */}
      <svg
        viewBox="0 0 220 220"
        className="pointer-events-none absolute -right-10 top-6 w-40 opacity-55 sm:-right-12 sm:w-44"
        aria-hidden="true"
      >
        <path
          d="M 224 14 C 176 42, 134 86, 102 146 M 156 64 C 132 52, 108 50, 84 58 M 132 104 C 154 108, 178 106, 200 96"
          fill="none"
          stroke="#e3dbce"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <CornflowerBlossom cx={118} cy={66} radius={28} rotation={-18} seed={601} petalCount={18} />
        <CornflowerBlossom cx={162} cy={118} radius={22} rotation={32} seed={619} petalCount={16} />
        <CornflowerBlossom cx={102} cy={146} radius={17} rotation={-42} seed={631} petalCount={14} />
      </svg>

      {/* Delicate embossed cornflower sprig peeking softly from bottom-left edge */}
      <svg
        viewBox="0 0 220 220"
        className="pointer-events-none absolute -left-10 bottom-8 w-40 opacity-50 sm:-left-12 sm:w-44"
        aria-hidden="true"
      >
        <path
          d="M -4 206 C 44 176, 86 132, 118 74 M 64 156 C 88 168, 112 170, 136 162 M 88 114 C 66 110, 42 112, 20 122"
          fill="none"
          stroke="#e3dbce"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <CornflowerBlossom cx={102} cy={150} radius={27} rotation={162} seed={701} petalCount={18} />
        <CornflowerBlossom cx={58} cy={98} radius={21} rotation={212} seed={719} petalCount={16} />
        <CornflowerBlossom cx={118} cy={74} radius={16} rotation={138} seed={731} petalCount={14} />
      </svg>

      {/* Subtle debossed outer hairline frame inside the page */}
      <div
        className="relative mx-auto border border-[#c9bfb0]/45 px-5 py-12 sm:px-6 sm:py-14"
        style={{
          boxShadow: 'inset 0 0 0 5px rgba(246,241,233,0.9), inset 0 0 0 6px rgba(201,191,176,0.28)',
        }}
      >
        {/* Subtle inner baroque corner ticks */}
        <CornerFiligree
          corner="top-left"
          className="pointer-events-none absolute left-1 top-1 w-14 opacity-45"
        />
        <CornerFiligree
          corner="top-right"
          className="pointer-events-none absolute right-1 top-1 w-14 opacity-45"
        />
        <CornerFiligree
          corner="bottom-left"
          className="pointer-events-none absolute bottom-1 left-1 w-14 opacity-45"
        />
        <CornerFiligree
          corner="bottom-right"
          className="pointer-events-none absolute bottom-1 right-1 w-14 opacity-45"
        />

        {/* ─── PART 1: INVITATION MESSAGE ─── */}
        <div
          ref={introRef}
          className={`reveal-item relative z-10 flex flex-col items-center ${
            introVisible ? 'reveal-visible' : ''
          }`}
        >
          {/* Minimal botanical divider crest */}
          <svg viewBox="0 0 120 26" className="mb-5 h-6 w-28 text-[#8ba0b8]" aria-hidden="true">
            <line x1="6" y1="13" x2="44" y2="13" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
            <line x1="76" y1="13" x2="114" y2="13" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
            <path
              d="M 60 4 L 63.5 9.5 L 69 13 L 63.5 16.5 L 60 22 L 56.5 16.5 L 51 13 L 56.5 9.5 Z"
              fill="currentColor"
              opacity="0.72"
            />
            <circle cx="48" cy="13" r="1.6" fill="currentColor" opacity="0.6" />
            <circle cx="72" cy="13" r="1.6" fill="currentColor" opacity="0.6" />
          </svg>

          <p className="text-[0.64rem] font-medium uppercase tracking-[0.28em] text-[#7c8c9e]">
            {blessing.eyebrow}
          </p>

          <h2
            className="letterpress-text mt-3 text-[clamp(1.75rem,7vw,2.2rem)] font-normal leading-tight text-[#473f39]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {blessing.title}
          </h2>

          <p className="mt-5 max-w-[20.5rem] text-[0.94rem] font-normal leading-[1.85] tracking-[0.02em] text-[#5c534b]">
            {blessing.message}
          </p>

          <p className="mt-5 max-w-[18rem] text-[0.84rem] italic leading-relaxed text-[#73808e]">
            {blessing.quote}
          </p>
        </div>

        {/* ─── PART 2: EMBOSSED R & A MONOGRAM CREST ─── */}
        <div
          ref={monogramRef}
          className={`reveal-item relative z-10 my-10 flex items-center justify-center ${
            monogramVisible ? 'reveal-visible' : ''
          }`}
          style={{ transitionDelay: '120ms' }}
        >
          <div className="relative flex h-28 w-28 items-center justify-center">
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="rgba(255, 253, 249, 0.72)"
                stroke="#b5c3d3"
                strokeWidth="1.2"
              />
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#cfc5b6"
                strokeWidth="0.9"
                strokeDasharray="2.5 3"
              />
              {/* Tiny botanical accents top & bottom of oval */}
              <path
                d="M 54 9 Q 60 2, 66 9 Q 60 13, 54 9 Z"
                fill="#9ab0c7"
                opacity="0.72"
              />
              <path
                d="M 54 111 Q 60 118, 66 111 Q 60 107, 54 111 Z"
                fill="#9ab0c7"
                opacity="0.72"
              />
            </svg>
            <div className="relative flex items-baseline justify-center gap-1">
              <span className="letterpress-text text-[1.85rem] font-normal tracking-wider text-[#4b433d]">
                {couple.initials[0]}
              </span>
              <span
                className="text-[1.45rem] text-[#6d839b]"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                &amp;
              </span>
              <span className="letterpress-text text-[1.85rem] font-normal tracking-wider text-[#4b433d]">
                {couple.initials[1]}
              </span>
            </div>
          </div>
        </div>

        {/* ─── PART 3: BOTH FAMILIES BLESSING BLOCK ─── */}
        <div
          ref={familiesRef}
          className={`reveal-item relative z-10 flex flex-col items-center gap-6 ${
            familiesVisible ? 'reveal-visible' : ''
          }`}
          style={{ transitionDelay: '140ms' }}
        >
          <div className="flex flex-col items-center">
            <span className="text-[0.6rem] uppercase tracking-[0.26em] text-[#83796f]">
              {families.brideSide.label}
            </span>
            <p className="letterpress-text mt-1.5 text-[1.08rem] font-medium uppercase tracking-[0.16em] text-[#4b433d]">
              {families.brideSide.title}
            </p>
            <span className="mt-1 text-[0.78rem] italic text-[#7a7067]">
              {families.brideSide.subtitle}
            </span>
          </div>

          <div className="flex w-28 items-center gap-2.5" aria-hidden="true">
            <span className="h-[1px] flex-1 bg-[#c7bdb0]/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#8fa4bc]/80" />
            <span className="h-[1px] flex-1 bg-[#c7bdb0]/70" />
          </div>

          <div className="flex flex-col items-center">
            <span className="text-[0.6rem] uppercase tracking-[0.26em] text-[#83796f]">
              {families.groomSide.label}
            </span>
            <p className="letterpress-text mt-1.5 text-[1.08rem] font-medium uppercase tracking-[0.16em] text-[#4b433d]">
              {families.groomSide.title}
            </p>
            <span className="mt-1 text-[0.78rem] italic text-[#7a7067]">
              {families.groomSide.subtitle}
            </span>
          </div>
        </div>

        {/* ─── PART 4: SAVE THE DATE CARD ─── */}
        <div
          ref={dateRef}
          className={`reveal-item relative z-10 mt-12 rounded-[3px] border border-[#b6c5d6]/65 bg-[#faf7f2]/85 px-5 py-7 shadow-[0_12px_28px_rgba(88,78,66,0.08)] ${
            dateVisible ? 'reveal-visible' : ''
          }`}
          style={{
            transitionDelay: '180ms',
            boxShadow:
              '0 10px 26px rgba(88, 78, 66, 0.08), inset 0 0 0 4px rgba(255, 254, 250, 0.9), inset 0 0 0 5px rgba(182, 197, 214, 0.35)',
          }}
        >
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.3em] text-[#6f859e]">
            {saveTheDate.eyebrow}
          </p>

          <p className="letterpress-text mt-3 text-[1.32rem] font-normal italic tracking-[0.04em] text-[#473f39]">
            {saveTheDate.date}
          </p>

          <div className="mx-auto my-3.5 h-[1px] w-16 bg-[#c5d1de]" aria-hidden="true" />

          <p className="text-[0.74rem] font-medium uppercase tracking-[0.2em] text-[#6d645b]">
            {saveTheDate.venue}
          </p>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-[#7c736b]">
            {saveTheDate.note}
          </p>
        </div>
      </div>
    </section>
  );
}
