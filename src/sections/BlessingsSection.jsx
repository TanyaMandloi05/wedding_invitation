import { useEffect, useState } from 'react';
import { weddingData } from '../data/wedding.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import {
  addBlessing,
  deleteBlessing,
  exportBlessingsCsv,
  isCloudSyncEnabled,
  loadBlessings,
  updateBlessingStatus,
} from '../utils/blessingsStore.js';

const RELATIONS = [
  "Bride's Family",
  "Groom's Family",
  'Friend',
  'Well-Wisher',
];

function isManageModeUrl() {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('blessings') === 'manage';
}

function formatDate(isoString) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return '';
  }
}

/**
 * Interactive Blessings Suite:
 *   1. "Send Your Blessings" form — saves new wishes with status: 'pending'.
 *   2. Public "Blessings Wall" — displays ONLY 'approved' wishes.
 *   3. Private Couple Review Mode (?blessings=manage) — lets the couple view
 *      every submission, approve/hide/delete wishes, and export CSV keepsake.
 */
export function BlessingsSection() {
  const { blessings: copy } = weddingData;
  const [formHeadRef, formHeadVisible] = useScrollReveal({ threshold: 0.14 });
  const [wallHeadRef, wallHeadVisible] = useScrollReveal({ threshold: 0.14 });

  const isManageMode = isManageModeUrl();
  const [allItems, setAllItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [manageFilter, setManageFilter] = useState('pending');

  const [name, setName] = useState('');
  const [relation, setRelation] = useState(RELATIONS[2]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  useEffect(() => {
    let active = true;
    loadBlessings(isManageMode ? 'all' : 'public')
      .then((data) => {
        if (active) setAllItems(data);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isManageMode]);

  const approvedItems = allItems.filter((item) => item.status === 'approved');
  const pendingCount = allItems.filter((item) => item.status === 'pending').length;
  const hiddenCount = allItems.filter((item) => item.status === 'hidden').length;

  const displayedManageItems =
    manageFilter === 'all'
      ? allItems
      : allItems.filter((item) => item.status === manageFilter);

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

    setError('');
    setIsSubmitting(true);
    try {
      const { entry } = await addBlessing({
        name: trimmedName,
        relation,
        message: trimmedMsg,
      });
      if (isManageMode) {
        setAllItems((prev) => [entry, ...prev]);
      }
      setSubmittedName(trimmedName);
      setName('');
      setMessage('');
    } catch (err) {
      setError(err?.message || 'Could not save your blessing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      const updated = await updateBlessingStatus(id, nextStatus);
      setAllItems(updated);
    } catch {
      // Keep UI calm; backend error can be retried
    }
  };

  const handleDelete = async (id) => {
    try {
      const updated = await deleteBlessing(id);
      setAllItems(updated);
    } catch {
      // Keep UI calm
    }
  };

  const scrollToWall = () => {
    document
      .getElementById('blessings-wall')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* ─── SEND YOUR BLESSINGS ─── */}
      <section
        id="blessings"
        className="relative flex w-full flex-col items-center overflow-hidden px-5 py-24 text-center sm:px-10 md:px-14"
        aria-label="Send your blessings to the couple"
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[38rem] sm:w-[46rem]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(255, 254, 251, 0.78) 0%, rgba(226, 236, 246, 0.24) 60%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        <div
          ref={formHeadRef}
          className={`reveal-item relative z-10 flex flex-col items-center ${
            formHeadVisible ? 'reveal-visible' : ''
          }`}
        >
          <p
            className="text-[clamp(0.88rem,2.7vw,1.04rem)] font-semibold uppercase tracking-[0.34em] text-[#163354]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {copy.eyebrow}
          </p>
          <h2
            className="mt-3 text-[clamp(3rem,11.2vw,4.6rem)] font-normal leading-[1.08] text-[#122c4a]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {copy.title}
          </h2>
          <p className="mt-3 max-w-[28rem] text-[clamp(1.08rem,3.6vw,1.22rem)] italic font-medium leading-relaxed text-[#1d3a5c]">
            {copy.subtitle}
          </p>
        </div>

        <div className="relative z-10 mt-12 w-full max-w-xl">
          {!submittedName ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-6 rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#ffffff]/84 via-[#f8f5ef]/78 to-[#e6eef6]/74 px-6 py-9 text-left shadow-[0_22px_56px_rgba(38,56,78,0.11),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md sm:px-10 sm:py-11"
            >
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="blessing-name"
                  className="text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-[#3c5673]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Your Name
                </label>
                <input
                  id="blessing-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your name"
                  className="w-full border-b border-[#8ba3bd]/55 bg-transparent py-2.5 text-[1.16rem] text-[#1f3246] placeholder:italic placeholder:text-[#8696a6] transition focus:border-[#344c66] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <span
                  className="text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-[#3c5673]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  With Love From
                </span>
                <div className="flex flex-wrap gap-2">
                  {RELATIONS.map((item) => {
                    const active = relation === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setRelation(item)}
                        aria-pressed={active}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-[0.72rem] font-medium uppercase tracking-[0.14em] transition-all duration-300 focus:outline-none ${
                          active
                            ? 'bg-[#3f5873] text-[#faf7f2] shadow-sm'
                            : 'border border-[#8ba3bd]/45 bg-white/65 text-[#45607c] hover:bg-white'
                        }`}
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="blessing-message"
                  className="text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-[#3c5673]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Your Blessing
                </label>
                <textarea
                  id="blessing-message"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Write a heartfelt wish or blessing for Aalind & Roshni..."
                  className="w-full resize-none border-b border-[#8ba3bd]/55 bg-transparent py-2 text-[1.14rem] leading-relaxed text-[#1f3246] placeholder:italic placeholder:text-[#8696a6] transition focus:border-[#344c66] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-[0.96rem] italic text-[#8a4d4d]" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#516e8d] to-[#39516b] px-8 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.24em] text-[#faf7f2] shadow-[0_12px_28px_rgba(42,62,84,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#5c7b9b] hover:to-[#405b78] active:translate-y-0 disabled:cursor-wait disabled:opacity-75 focus:outline-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-[#e2ecf6]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
                </svg>
                <span>{isSubmitting ? 'Sending...' : copy.submitLabel}</span>
              </button>
            </form>
          ) : (
            <div className="date-bloom flex flex-col items-center rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#ffffff]/86 via-[#f8f5ef]/80 to-[#e6eef6]/76 px-7 py-12 text-center shadow-[0_22px_56px_rgba(38,56,78,0.12)] backdrop-blur-md sm:px-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#516e8d] to-[#39516b] text-[#faf7f2] shadow-[0_12px_26px_rgba(42,62,84,0.24)]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>

              <h3
                className="mt-6 text-[clamp(2.2rem,8vw,2.9rem)] font-normal leading-none text-[#1e3145]"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                Thank you, {submittedName}
              </h3>

              <p className="mt-4 max-w-[24rem] text-[clamp(1.06rem,3.6vw,1.2rem)] italic leading-relaxed text-[#475869]">
                {copy.confirmationMessage}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={scrollToWall}
                  className="cursor-pointer rounded-full bg-[#3f5873] px-6 py-2.5 text-[0.74rem] font-semibold uppercase tracking-[0.2em] text-[#faf7f2] shadow-sm transition hover:bg-[#324961] focus:outline-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Blessings Wall
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedName('')}
                  className="cursor-pointer rounded-full border border-[#8ba3bd]/50 bg-white/75 px-5 py-2.5 text-[0.74rem] font-semibold uppercase tracking-[0.2em] text-[#354f6b] transition hover:bg-white focus:outline-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Send Another
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─── SEPARATE BLESSINGS WALL (Approved wishes only for guests) ─── */}
      <section
        id="blessings-wall"
        className="relative flex w-full flex-col items-center overflow-hidden px-5 py-20 text-center sm:px-10 md:px-14"
        aria-label="Blessings wall"
      >
        <div
          ref={wallHeadRef}
          className={`reveal-item relative z-10 flex flex-col items-center ${
            wallHeadVisible ? 'reveal-visible' : ''
          }`}
        >
          <p
            className="text-[clamp(0.84rem,2.5vw,1rem)] font-semibold uppercase tracking-[0.32em] text-[#163354]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {copy.wallEyebrow}
          </p>
          <h2
            className="mt-2.5 text-[clamp(2.8rem,10.5vw,4.2rem)] font-normal leading-[1.08] text-[#122c4a]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {copy.wallTitle}
          </h2>
          {!isManageMode && approvedItems.length > 0 && (
            <p
              className="mt-3 text-[0.76rem] font-medium uppercase tracking-[0.24em] text-[#5c748d]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {approvedItems.length}{' '}
              {approvedItems.length === 1 ? 'Approved Blessing' : 'Approved Blessings'}
            </p>
          )}
        </div>

        {/* Private Couple Moderation Console (only visible at ?blessings=manage) */}
        {isManageMode && (
          <div className="relative z-10 mt-8 w-full max-w-5xl rounded-2xl border border-[#8ba3bd]/45 bg-white/80 p-5 text-left shadow-[0_14px_38px_rgba(44,64,86,0.1)] backdrop-blur-md sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#8ba3bd]/25 pb-4">
              <div>
                <p
                  className="text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-[#223447]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Couple&rsquo;s Review Mode
                </p>
                <p className="mt-1 text-[0.95rem] italic text-[#54687d]">
                  {isCloudSyncEnabled()
                    ? 'Synced with cloud storage — only approved wishes appear to guests.'
                    : 'Local preview storage — connect Google Sheets or Supabase for multi-device sync.'}
                </p>
              </div>

              {allItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => exportBlessingsCsv(allItems)}
                  className="cursor-pointer rounded-full border border-[#8ba3bd]/50 bg-[#eef3f8] px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#2e4660] transition hover:bg-white focus:outline-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Export CSV ({allItems.length})
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { id: 'pending', label: `Pending (${pendingCount})` },
                { id: 'approved', label: `Approved (${approvedItems.length})` },
                { id: 'hidden', label: `Hidden (${hiddenCount})` },
                { id: 'all', label: `All (${allItems.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setManageFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition focus:outline-none ${
                    manageFilter === tab.id
                      ? 'bg-[#3f5873] text-[#faf7f2]'
                      : 'border border-[#8ba3bd]/40 bg-white/70 text-[#45607c] hover:bg-white'
                  }`}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="relative z-10 mt-10 w-full max-w-5xl">
          {isLoading ? (
            <p className="text-[1.08rem] italic text-[#5e7286]">Loading blessings...</p>
          ) : isManageMode ? (
            displayedManageItems.length === 0 ? (
              <p className="text-[1.08rem] italic text-[#5e7286]">
                No blessings in this filter yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {displayedManageItems.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/80 bg-white/82 px-6 py-6 text-left shadow-[0_12px_32px_rgba(44,64,86,0.08)]"
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] ${
                          item.status === 'approved'
                            ? 'bg-[#dfe9f2] text-[#2c4b68]'
                            : item.status === 'hidden'
                              ? 'bg-[#ece9e4] text-[#6d655c]'
                              : 'bg-[#e8eff6] text-[#4d6782]'
                        }`}
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item.status}
                      </span>
                      <p className="mt-4 text-[1.06rem] italic leading-[1.6] text-[#2c3f52]">
                        &ldquo;{item.message}&rdquo;
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#8ba3bd]/25 pt-4">
                      <p
                        className="text-[0.84rem] font-semibold uppercase tracking-[0.14em] text-[#1e3145]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item.name}
                      </p>
                      <p className="text-[0.86rem] italic text-[#5a728a]">
                        {item.relation} &middot; {formatDate(item.createdAt)}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.status !== 'approved' && (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(item.id, 'approved')}
                            className="cursor-pointer rounded-full bg-[#3f5873] px-3.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-[#faf7f2] hover:bg-[#314860] focus:outline-none"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            Approve
                          </button>
                        )}
                        {item.status !== 'hidden' && (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(item.id, 'hidden')}
                            className="cursor-pointer rounded-full border border-[#8ba3bd]/50 bg-white px-3.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-[#435c75] hover:bg-[#eef3f8] focus:outline-none"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            Hide
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="cursor-pointer rounded-full border border-[#c9b2b2]/60 bg-white px-3.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-[#845050] hover:bg-[#faf2f2] focus:outline-none"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )
          ) : approvedItems.length === 0 ? (
            <div className="mx-auto max-w-md rounded-2xl border border-white/70 bg-white/45 px-7 py-10 backdrop-blur-sm">
              <p className="text-[1.12rem] italic leading-relaxed text-[#4f6275]">
                {copy.emptyMessage}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {approvedItems.map((item) => (
                <article
                  key={item.id}
                  className="date-bloom flex flex-col justify-between rounded-2xl border border-white/80 bg-gradient-to-br from-[#ffffff]/82 via-[#f8f5ef]/76 to-[#e7eff6]/70 px-6 py-7 text-left shadow-[0_14px_36px_rgba(44,64,86,0.08)] backdrop-blur-md"
                >
                  <p className="text-[1.1rem] italic leading-[1.68] text-[#2c3f52]">
                    &ldquo;{item.message}&rdquo;
                  </p>

                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#8ba3bd]/25 pt-4">
                    <div>
                      <p
                        className="text-[0.86rem] font-semibold uppercase tracking-[0.14em] text-[#1e3145]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item.name}
                      </p>
                      {item.relation && (
                        <p className="mt-0.5 text-[0.9rem] italic text-[#5a728a]">
                          {item.relation}
                        </p>
                      )}
                    </div>
                    {item.createdAt && (
                      <span className="whitespace-nowrap text-[0.76rem] italic text-[#738699]">
                        {formatDate(item.createdAt)}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
