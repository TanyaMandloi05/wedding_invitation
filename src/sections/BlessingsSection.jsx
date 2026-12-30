import { useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/wedding.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { addBlessing } from '../utils/blessingsStore.js';
import { CatchHeartsGame } from '../components/games/CatchHeartsGame.jsx';
import { EnvelopeBowSeal } from '../components/ui/BlessingOrnaments.jsx';

const RELATIONS = [
  { id: "Bride's Family", label: "Bride's Family", icon: 'family' },
  { id: "Groom's Family", label: "Groom's Family", icon: 'family' },
  { id: 'Friend', label: 'Friend', icon: 'person' },
  { id: 'Well-Wisher', label: 'Well-Wisher', icon: 'sparkle' },
];

function RelationIcon({ type, active }) {
  const color = active ? 'text-[#e8eff7]' : 'text-[#365476]';
  if (type === 'family') {
    return (
      <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 shrink-0 ${color}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="3.5" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.85" />
        <path d="M16 3.5a3.5 3.5 0 0 1 0 6.8" />
      </svg>
    );
  }
  if (type === 'sparkle') {
    return (
      <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 shrink-0 ${color}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l1.9 5.8L20 12l-6.1 3.2L12 21l-1.9-5.8L4 12l6.1-3.2L12 3Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 shrink-0 ${color}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

/**
 * Luxury Envelope shell used for both the Blessing form and the Confirmation card,
 * keeping the satin dusty-blue bow, champagne-gold heart wax seal, pocket flap,
 * and delicate floral sprigs consistent across both states.
 */
function EnvelopeShell({ children, cardRef, className = '' }) {
  return (
    <div ref={cardRef} className={`relative mx-auto w-full max-w-[36rem] pt-4 ${className}`}>
      {/* Soft satin bow & champagne-gold heart wax seal */}
      <div data-seal-anchor="true">
        <EnvelopeBowSeal />
      </div>

      {/* Outer envelope pocket silhouette — compact & balanced on phone */}
      <div className="relative overflow-hidden rounded-[1.7rem] border border-white/90 bg-gradient-to-b from-[#ffffff] via-[#f5f8fc] to-[#e4edf6] px-4 pb-6 pt-9 shadow-[0_22px_54px_rgba(24,44,68,0.16),inset_0_1px_0_rgba(255,255,255,0.96)] sm:rounded-[2rem] sm:px-10 sm:pb-11 sm:pt-15">
        {/* Subtle dusty-blue bottom envelope V-pocket lining */}
        <svg
          viewBox="0 0 600 110"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5rem] w-full sm:h-[4.8rem]"
          aria-hidden="true"
        >
          <path d="M0 0L300 84L600 0V110H0V0Z" fill="url(#envPocketBlue)" opacity="0.52" />
          <path d="M0 0L300 84L600 0" stroke="rgba(255,255,255,0.95)" strokeWidth="2.5" fill="none" />
          <defs>
            <linearGradient id="envPocketBlue" x1="300" y1="0" x2="300" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#dfe8f2" />
              <stop offset="100%" stopColor="#b8cbe0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Subtle inner border only on larger screens so phone stays airy */}
        <div
          className="pointer-events-none absolute inset-x-5 top-5 bottom-5 hidden rounded-[1.5rem] border border-[#c5d4e4]/35 sm:block"
          aria-hidden="true"
        />

        {/* Card inner content */}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

/**
 * Main-site Blessings Suite:
 *   - Dreamy sky-staged Catch the Hearts cumulative mini-game
 *   - Luxury sealed-envelope write-only Blessing form
 *   - Magical flying-hearts animation soaring into the confirmation envelope card
 */
export function BlessingsSection() {
  const { blessings: copy } = weddingData;
  const [headRef, headVisible] = useScrollReveal({ threshold: 0.14 });

  const gameRef = useRef(null);
  const confirmCardRef = useRef(null);

  const [totalHearts, setTotalHearts] = useState(0);
  const [sealedHearts, setSealedHearts] = useState(0);
  const [displayedHearts, setDisplayedHearts] = useState(0);
  const [flyingHearts, setFlyingHearts] = useState([]);
  const [cardPulsing, setCardPulsing] = useState(false);

  const [name, setName] = useState('');
  const [relation, setRelation] = useState(RELATIONS[2].id);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  // Smooth count-up inside the confirmation badge as flying hearts land
  useEffect(() => {
    if (!submittedName || sealedHearts <= 0) return;

    let current = 0;
    const stepMs = Math.max(24, Math.min(80, Math.round(900 / sealedHearts)));
    const timer = window.setInterval(() => {
      current += 1;
      setDisplayedHearts(current);
      if (current >= sealedHearts) {
        window.clearInterval(timer);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [submittedName, sealedHearts]);

  const launchFlyingHearts = (count) => {
    if (count <= 0) return;
    const srcContainer = gameRef.current;
    const dstContainer = confirmCardRef.current;
    if (!srcContainer || !dstContainer) return;

    // Launch clearly from the basket (clamped inside top viewport on short phones so every flight is visible!)
    const basketEl = srcContainer.querySelector('[data-basket-anchor]') || srcContainer;
    const sealEl = dstContainer.querySelector('[data-seal-anchor]') || dstContainer;

    const srcRect = basketEl.getBoundingClientRect();
    const dstRect = sealEl.getBoundingClientRect();

    const originX = srcRect.left + srcRect.width / 2;
    const rawOriginY = srcRect.top + srcRect.height * 0.36;
    const originY = Math.max(36, Math.min(window.innerHeight - 160, rawOriginY));
    const targetX = dstRect.left + dstRect.width / 2;
    const targetY = dstRect.top + Math.min(48, dstRect.height / 2);
    const visualCount = Math.min(18, Math.max(6, count));

    const batch = Array.from({ length: visualCount }, (_, i) => {
      const spreadX = (Math.random() - 0.5) * Math.min(200, window.innerWidth * 0.45);
      const startX = originX + spreadX;
      const startY = originY + (Math.random() - 0.5) * 28;
      const colors = ['#1e3d62', '#3a5f88', '#688fb8', '#d7e7f6', '#ffffff'];
      return {
        id: `${Date.now()}-${i}`,
        left: startX,
        top: startY,
        dx: `${Math.round(targetX - startX)}px`,
        dy: `${Math.round(targetY - startY)}px`,
        arc: `${Math.round((i % 2 === 0 ? -1 : 1) * (58 + Math.random() * 62))}px`,
        rot: `${Math.round((i % 2 === 0 ? 1 : -1) * (18 + Math.random() * 28))}deg`,
        size: 26 + (i % 4) * 4,
        color: colors[i % colors.length],
        delay: `${i * 65}ms`,
      };
    });

    setFlyingHearts(batch);

    window.setTimeout(() => setCardPulsing(true), 760);
    window.setTimeout(() => {
      setCardPulsing(false);
      setFlyingHearts([]);
    }, 1020 + visualCount * 65 + 220);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!trimmedMsg) {
      setError('Please write a short blessing or wish for the couple.');
      return;
    }

    const heartsToSeal = totalHearts;
    setError('');
    setIsSubmitting(true);
    try {
      await addBlessing({
        name: trimmedName,
        relation,
        message: trimmedMsg,
        hearts: heartsToSeal,
      });
      setSealedHearts(heartsToSeal);
      setDisplayedHearts(0);
      setSubmittedName(trimmedName);
      setTotalHearts(0);
      setName('');
      setMessage('');

      // Launch visibly from the woven basket on the next paint so guests watch every heart soar in
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          launchFlyingHearts(heartsToSeal);
        });
      });
    } catch (err) {
      setError(err?.message || 'Could not send your blessing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendAnother = () => {
    setSubmittedName('');
    setSealedHearts(0);
    setDisplayedHearts(0);
    setFlyingHearts([]);
  };

  return (
    <section
      id="blessings"
      className="relative z-[2] flex w-full flex-col items-center overflow-hidden px-5 py-24 text-center sm:px-10 md:px-14"
      aria-label="Send your blessings to Aalind and Roshni"
    >
      {/* Flying hearts overlay soaring from game basket into confirmation wax seal */}
      {flyingHearts.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden="true">
          {flyingHearts.map((h) => (
            <svg
              key={h.id}
              viewBox="0 0 24 24"
              className="heart-fly fixed drop-shadow-[0_4px_12px_rgba(32,52,74,0.38)]"
              style={{
                left: `${h.left}px`,
                top: `${h.top}px`,
                width: `${h.size}px`,
                height: `${h.size}px`,
                color: h.color,
                animationDelay: h.delay,
                '--fly-dx': h.dx,
                '--fly-dy': h.dy,
                '--fly-arc': h.arc,
                '--fly-rot': h.rot,
              }}
              fill="currentColor"
            >
              <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
            </svg>
          ))}
        </div>
      )}

      {/* Soft ambient halo */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[42rem] sm:w-[48rem]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255, 254, 251, 0.62) 0%, rgba(226, 236, 246, 0.18) 62%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Editorial Section Header with delicate hairline & tiny heart divider */}
      <div
        ref={headRef}
        className={`reveal-item relative z-10 flex flex-col items-center ${
          headVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#2e4b6c]/60 sm:w-12" aria-hidden="true" />
          <p
            className="text-[clamp(0.84rem,2.6vw,0.98rem)] font-semibold uppercase tracking-[0.3em] text-[#163354]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {copy.eyebrow}
          </p>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#2e4b6c]/60 sm:w-12" aria-hidden="true" />
        </div>

        <h2
          className="mt-2.5 text-[clamp(3rem,11.2vw,4.7rem)] font-normal leading-[1.06] text-[#122c4a]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {copy.title}
        </h2>

        <p className="mt-2.5 max-w-[29rem] text-balance text-[clamp(1.2rem,4.3vw,1.36rem)] italic font-semibold leading-[1.52] text-[#102946]">
          {copy.subtitle}
        </p>

        <div className="mt-4 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#4f6d8c]/45 sm:w-24" />
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#365476]" fill="currentColor">
            <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
          </svg>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#4f6d8c]/45 sm:w-24" />
        </div>
      </div>

      {/* Dreamy sky-staged Catch the Hearts mini-game */}
      <div className="relative z-10 mt-9 w-full">
        <CatchHeartsGame
          totalHearts={totalHearts}
          onCatchHeart={() => setTotalHearts((prev) => prev + 1)}
          containerRef={gameRef}
        />
      </div>

      {/* Luxury Sealed-Envelope Blessing Form or Confirmation Card */}
      <div className="relative z-10 mt-8 w-full">
        {!submittedName ? (
          <EnvelopeShell>
            <div className="flex items-center justify-center">
              <h3
                className="text-[clamp(2rem,7.2vw,2.9rem)] font-normal leading-none text-[#122c4a]"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                Your Blessing
              </h3>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-4 flex flex-col gap-3.5 text-left sm:mt-6 sm:gap-5"
            >
              {/* Name field with inline user icon */}
              <div className="flex flex-col gap-1 sm:gap-2">
                <label
                  htmlFor="blessing-name"
                  className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#163354] sm:text-[0.76rem] sm:tracking-[0.2em]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Your Name
                </label>
                <div className="flex items-center gap-2.5 rounded-full border border-[#8ba3bd]/45 bg-white/88 px-3.5 py-2 shadow-[inset_0_1px_3px_rgba(24,44,68,0.05)] transition focus-within:border-[#36516e] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(79,109,140,0.14)] sm:gap-3 sm:px-4 sm:py-2.5">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#405d7e] sm:h-4.5 sm:w-4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                  <input
                    id="blessing-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your name"
                    className="w-full bg-transparent text-[1.1rem] font-semibold text-[#0c223c] placeholder:font-medium placeholder:italic placeholder:text-[#5e7791] focus:outline-none sm:text-[1.24rem]"
                  />
                </div>
              </div>

              {/* With Love From pills with crisp inline icons */}
              <div className="flex flex-col gap-1 sm:gap-2">
                <span
                  className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#163354] sm:text-[0.76rem] sm:tracking-[0.2em]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  With Love From
                </span>
                <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
                  {RELATIONS.map((item) => {
                    const active = relation === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setRelation(item.id)}
                        aria-pressed={active}
                        className={`inline-flex cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[0.84rem] font-semibold transition-all duration-300 focus:outline-none sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-[0.9rem] ${
                          active
                            ? 'bg-gradient-to-b from-[#4c6b8e] to-[#2e4a69] text-[#faf7f2] shadow-[0_6px_16px_rgba(24,44,68,0.22)]'
                            : 'border border-[#8ba3bd]/45 bg-white/86 text-[#163354] hover:border-[#4f6d8c]/60 hover:bg-white'
                        }`}
                      >
                        <RelationIcon type={item.icon} active={active} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Blessing textarea with inline pencil icon */}
              <div className="flex flex-col gap-1 sm:gap-2">
                <label
                  htmlFor="blessing-message"
                  className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#163354] sm:text-[0.76rem] sm:tracking-[0.2em]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Your Blessing
                </label>
                <div className="flex items-start gap-2.5 rounded-[1.1rem] border border-[#8ba3bd]/45 bg-white/88 px-3.5 py-2 shadow-[inset_0_1px_3px_rgba(24,44,68,0.05)] transition focus-within:border-[#36516e] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(79,109,140,0.14)] sm:gap-3 sm:rounded-[1.2rem] sm:px-4 sm:py-3">
                  <svg viewBox="0 0 24 24" className="mt-1 h-4 w-4 shrink-0 text-[#405d7e] sm:h-4.5 sm:w-4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
                  </svg>
                  <textarea
                    id="blessing-message"
                    rows={2}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Write a wish for Aalind & Roshni..."
                    className="w-full resize-none bg-transparent text-[1.08rem] font-semibold leading-snug text-[#0c223c] placeholder:font-medium placeholder:italic placeholder:text-[#5e7791] focus:outline-none sm:text-[1.22rem] sm:leading-relaxed"
                  />
                </div>
              </div>

              {error && (
                <p className="text-center text-[0.95rem] italic font-semibold text-[#8a3b3b]" role="alert">
                  {error}
                </p>
              )}

              {/* Champagne-gold rimmed deep navy submit pill */}
              <div className="mt-1 flex justify-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="blessing-gold-cta inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-8 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-[#faf7f2] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-75 focus:outline-none sm:w-auto sm:gap-2.5 sm:px-12 sm:py-3.5 sm:text-[0.82rem] sm:tracking-[0.2em]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4.5 w-4.5 text-[#e6eff7]"
                    fill={totalHearts > 0 ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
                  </svg>
                  <span>
                    {isSubmitting
                      ? 'Sending...'
                      : totalHearts > 0
                        ? `${copy.submitLabel} · ${totalHearts} ${totalHearts === 1 ? 'Heart' : 'Hearts'}`
                        : copy.submitLabel}
                  </span>
                </button>
              </div>
            </form>
          </EnvelopeShell>
        ) : (
          /* Matching sealed-envelope confirmation card receiving flying hearts */
          <EnvelopeShell
            cardRef={confirmCardRef}
            className={`date-bloom transition-transform duration-500 ${
              cardPulsing ? 'card-seal-pulse scale-[1.015]' : ''
            }`}
          >
            <div className="flex flex-col items-center py-4 text-center">
              <div className="flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#4f6c8b] to-[#2e4a69] text-[#faf7f2] shadow-[0_10px_22px_rgba(24,44,68,0.24)]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
              </div>

              <h3
                className="mt-5 text-[clamp(2.45rem,8.8vw,3.2rem)] font-normal leading-tight text-[#122c4a]"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                Thank you, {submittedName}
              </h3>

              <p className="mt-3 max-w-[25rem] text-balance text-[clamp(1.2rem,4.3vw,1.34rem)] italic font-semibold leading-[1.55] text-[#102946]">
                {copy.confirmationMessage}
              </p>

              {/* Collected hearts sealed badge */}
              {sealedHearts > 0 && (
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#8ba3bd]/55 bg-white/88 px-5 py-2 text-[#122c4a] shadow-sm">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-[#2c4a6b]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
                  </svg>
                  <span
                    className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] tabular-nums"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {displayedHearts} {sealedHearts === 1 ? 'Heart' : 'Hearts'} Sealed With Love
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handleSendAnother}
                className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#8ba3bd]/60 bg-white/92 px-8 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.22em] text-[#143050] shadow-[0_6px_18px_rgba(24,44,68,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3c5673]/70 hover:bg-white hover:text-[#0c223c] active:translate-y-0 focus:outline-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {copy.sendAnotherLabel}
              </button>
            </div>
          </EnvelopeShell>
        )}
      </div>
    </section>
  );
}
