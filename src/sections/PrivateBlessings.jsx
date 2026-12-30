import { useMemo, useState } from 'react';
import {
  deletePrivateBlessing,
  exportBlessingsCsv,
  fetchPrivateBlessings,
  toggleBlessingFavorite,
} from '../utils/blessingsStore.js';
import {
  EnvelopeBowSeal,
  TinyBowDivider,
} from '../components/ui/BlessingOrnaments.jsx';

const FILTER_TABS = [
  { id: 'All', label: 'All', icon: 'grid' },
  { id: 'Favorites', label: 'Favorites', icon: 'heart' },
  { id: "Bride's Family", label: "Bride's Family", icon: 'family' },
  { id: "Groom's Family", label: "Groom's Family", icon: 'family' },
  { id: 'Friend', label: 'Friend', icon: 'person' },
  { id: 'Well-Wisher', label: 'Well-Wisher', icon: 'sparkle' },
];

const POP_BURST = [
  { px: '-20px', py: '-22px' },
  { px: '0px', py: '-28px' },
  { px: '20px', py: '-20px' },
  { px: '-16px', py: '-8px' },
  { px: '18px', py: '-10px' },
];

function formatDate(isoString) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return '';
  }
}

function PillIcon({ type, className = 'h-3.5 w-3.5 shrink-0' }) {
  if (type === 'grid') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
      </svg>
    );
  }
  if (type === 'heart') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20.5s-6.8-4.4-8.9-8.4C1.5 8.8 3.4 5.2 7 5.2c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.6 0 5.5 3.6 3.9 6.9-2.1 4-8.9 8.4-8.9 8.4Z" />
      </svg>
    );
  }
  if (type === 'family') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="3.4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.85" />
        <path d="M16 3.5a3.4 3.4 0 0 1 0 6.6" />
      </svg>
    );
  }
  if (type === 'sparkle') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l1.9 5.8L20 12l-6.1 3.2L12 21l-1.9-5.8L4 12l6.1-3.2L12 3Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

function relationIconType(relation) {
  if (relation === "Bride's Family" || relation === "Groom's Family") return 'family';
  if (relation === 'Well-Wisher') return 'sparkle';
  return 'person';
}

/**
 * Interactive luxury keepsake card inside Aalind & Roshni's private wall.
 */
function BlessingCard({ item, index, onFavorite, onDelete }) {
  const [popKey, setPopKey] = useState(0);
  const heartCount = Number(item.hearts) || 0;

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 70, 420)}ms` }}
      className={`date-bloom group relative flex flex-col justify-between overflow-hidden rounded-[1.85rem] border px-6 py-7 text-left backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 sm:px-9 sm:py-8 ${
        item.favorite
          ? 'border-[#5c7ea0]/55 bg-gradient-to-br from-[#ffffff]/96 via-[#f5f8fc]/92 to-[#dce7f2]/88 shadow-[0_20px_50px_rgba(24,44,68,0.16),inset_0_1px_0_rgba(255,255,255,0.96)] hover:shadow-[0_28px_62px_rgba(24,44,68,0.22)]'
          : 'border-white/90 bg-gradient-to-br from-[#ffffff]/94 via-[#f9f6f0]/90 to-[#e6eef6]/82 shadow-[0_16px_42px_rgba(24,44,68,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] hover:border-white hover:shadow-[0_26px_56px_rgba(24,44,68,0.19)]'
      }`}
    >
      {/* Sweeping diagonal silk sheen on hover */}
      <div
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Top badges row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dce7f2] px-3.5 py-1.5 text-[0.9rem] font-semibold text-[#122c4a]">
              <PillIcon type={relationIconType(item.relation)} className="h-3.5 w-3.5 text-[#2d4c6e]" />
              <span>{item.relation || 'Guest'}</span>
            </span>

            {heartCount > 0 && (
              <button
                type="button"
                onClick={() => setPopKey((k) => k + 1)}
                title="Tap to celebrate these hearts!"
                className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#456384] to-[#2c4663] px-3.5 py-1.5 text-[0.8rem] font-semibold tracking-[0.04em] text-[#faf7f2] shadow-sm transition-transform duration-300 hover:scale-105 active:scale-95 focus:outline-none"
              >
                {popKey > 0 &&
                  POP_BURST.map((pt, i) => (
                    <svg
                      key={`${popKey}-${i}`}
                      viewBox="0 0 24 24"
                      className="mini-heart-pop pointer-events-none absolute left-1/2 top-1/2 h-3.5 w-3.5 text-[#36516e]"
                      style={{ '--px': pt.px, '--py': pt.py }}
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
                    </svg>
                  ))}
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#f7e7c6]" fill="currentColor" aria-hidden="true">
                  <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
                </svg>
                <span className="tabular-nums">
                  {heartCount} {heartCount === 1 ? 'Heart' : 'Hearts'}
                </span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onFavorite(item)}
            aria-label={item.favorite ? 'Remove favorite' : 'Mark as favorite'}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none ${
              item.favorite
                ? 'border-[#8ba3bd]/60 bg-[#dce7f2] text-[#1a3c61] shadow-sm'
                : 'border-[#8ba3bd]/35 bg-white/85 text-[#2d4c6e] hover:border-[#4f6d8c]/55 hover:bg-white'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4.5 w-4.5"
              fill={item.favorite ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.9"
            >
              <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
            </svg>
          </button>
        </div>

        {/* Wish message */}
        <p className="mt-5 text-[clamp(1.38rem,4.5vw,1.68rem)] italic font-semibold leading-[1.52] text-[#0e243e]">
          &ldquo;{item.message}&rdquo;
        </p>
      </div>

      {/* Footer row: name, calendar date, trash delete pill */}
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#7c97b3]/30 pt-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <p className="inline-flex items-center gap-1.5 text-[1.08rem] font-semibold tracking-[0.02em] text-[#0c223c]">
            <PillIcon type="person" className="h-4 w-4 text-[#2e4c6f]" />
            <span>{item.name}</span>
          </p>

          {item.createdAt && (
            <>
              <span className="hidden h-4 w-px bg-[#7c97b3]/50 sm:inline-block" aria-hidden="true" />
              <p className="inline-flex items-center gap-1.5 text-[0.98rem] font-semibold text-[#163659]">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#2e4c6f]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <span>{formatDate(item.createdAt)}</span>
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onDelete(item.id)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#b55555]/55 bg-white/95 px-4 py-1.5 text-[0.92rem] font-semibold text-[#8b2222] shadow-sm transition-all duration-300 hover:scale-105 hover:border-[#8b2222] hover:bg-[#faeaea] active:scale-95 focus:outline-none"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
          </svg>
          <span>Delete</span>
        </button>
      </div>
    </article>
  );
}

/**
 * Dedicated Private Blessings Page (/couple-blessings) for Aalind & Roshni.
 */
export function PrivateBlessings() {
  const [passcodeInput, setPasscodeInput] = useState('');
  const [activePasscode, setActivePasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);

  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [actionError, setActionError] = useState('');

  const handleUnlock = async (event) => {
    event.preventDefault();
    setAuthError('');
    setIsUnlocking(true);
    try {
      const data = await fetchPrivateBlessings(passcodeInput);
      setActivePasscode(passcodeInput.trim());
      setItems(data);
      setPasscodeInput('');
    } catch (err) {
      setAuthError(err?.message || 'Incorrect passcode. Access denied.');
    } finally {
      setIsUnlocking(false);
    }
  };

  const handleSignOut = () => {
    setActivePasscode('');
    setItems([]);
    setPasscodeInput('');
    setAuthError('');
    setActionError('');
  };

  const handleFavorite = async (entry) => {
    const nextFav = !entry.favorite;
    setActionError('');
    setItems((prev) =>
      prev.map((item) => (item.id === entry.id ? { ...item, favorite: nextFav } : item))
    );
    try {
      const serverList = await toggleBlessingFavorite(entry.id, nextFav, activePasscode);
      if (Array.isArray(serverList)) {
        setItems(serverList);
      }
    } catch (err) {
      setItems((prev) =>
        prev.map((item) => (item.id === entry.id ? { ...item, favorite: entry.favorite } : item))
      );
      setActionError(err?.message || 'Could not update favorite.');
    }
  };

  const handleDelete = async (id) => {
    setActionError('');
    try {
      const serverList = await deletePrivateBlessing(id, activePasscode);
      if (Array.isArray(serverList)) {
        setItems(serverList);
      } else {
        setItems((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err) {
      setActionError(err?.message || 'Could not delete blessing.');
    }
  };

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchFilter =
        filter === 'All'
          ? true
          : filter === 'Favorites'
            ? Boolean(item.favorite)
            : item.relation === filter;
      const matchSearch =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.message?.toLowerCase().includes(q) ||
        item.relation?.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });
  }, [items, filter, search]);

  const favoriteCount = items.filter((i) => i.favorite).length;
  const totalHeartsReceived = items.reduce((sum, i) => sum + (Number(i.hearts) || 0), 0);

  return (
    <section className="relative z-[2] flex min-h-[100dvh] w-full flex-col items-center overflow-x-clip px-5 py-14 text-center sm:px-10 sm:py-18">
      {/* Top quiet link back to the invitation */}
      <a
        href="/"
        className="relative z-10 mb-8 inline-flex items-center gap-2 border-b border-[#1d3a5c]/45 pb-0.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#163354] transition hover:border-[#0c223c] hover:text-[#0c223c]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        <span>Wedding Invitation</span>
      </a>

      {/* Elegant editorial header matching reference */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#2e4b6c]/60 sm:w-12" aria-hidden="true" />
          <p
            className="text-[clamp(0.8rem,2.4vw,0.96rem)] font-semibold uppercase tracking-[0.34em] text-[#163354]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Aalind &amp; Roshni
          </p>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#2e4b6c]/60 sm:w-12" aria-hidden="true" />
        </div>

        <h1
          className="mt-2 text-[clamp(3.2rem,11.5vw,4.9rem)] font-normal leading-[1.04] text-[#122c4a]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Blessings Wall
        </h1>

        <p className="mt-3 max-w-[30rem] text-balance text-[clamp(1.16rem,4vw,1.32rem)] italic font-semibold leading-[1.5] text-[#102946]">
          A collection of love, wishes and blessings from our dearest ones.
        </p>
      </div>

      {!activePasscode ? (
        /* Passcode gate wrapped in matching sealed ivory envelope */
        <div className="relative z-10 mt-10 w-full max-w-[30rem] pt-2">
          <EnvelopeBowSeal />
          <form
            onSubmit={handleUnlock}
            className="date-bloom relative flex flex-col items-center gap-5 overflow-hidden rounded-[2rem] border border-white/90 bg-gradient-to-b from-[#fdfaf5] via-[#f9f5ee] to-[#ece5da] px-7 pb-10 pt-14 text-center shadow-[0_26px_64px_rgba(24,44,68,0.18),inset_0_1px_0_rgba(255,255,255,0.96)] sm:px-10 sm:pt-16"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#4f6c8b] to-[#2e4a69] text-[#faf7f2] shadow-[0_10px_22px_rgba(24,44,68,0.22)]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="11" width="16" height="10" rx="2.5" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
            </span>

            <p className="max-w-[21rem] text-[1.16rem] italic font-semibold leading-relaxed text-[#102946]">
              This private keepsake is reserved exclusively for Aalind &amp; Roshni. Enter your secret passcode to read your guests&rsquo; wishes.
            </p>

            <input
              type="password"
              value={passcodeInput}
              onChange={(e) => {
                setPasscodeInput(e.target.value);
                if (authError) setAuthError('');
              }}
              placeholder="Enter private passcode"
              autoComplete="current-password"
              className="w-full rounded-full border border-[#8ba3bd]/50 bg-white/90 px-5 py-3 text-center text-[1.15rem] font-semibold tracking-[0.14em] text-[#0c223c] shadow-inner placeholder:font-medium placeholder:italic placeholder:tracking-normal placeholder:text-[#5e7791] focus:border-[#36516e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8ba3bd]/25"
            />

            {authError && (
              <p className="text-[1rem] italic font-semibold text-[#8a3b3b]" role="alert">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={isUnlocking}
              className="blessing-gold-cta w-full cursor-pointer rounded-full px-8 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.22em] text-[#faf7f2] transition hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-75 focus:outline-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {isUnlocking ? 'Unlocking...' : 'Unlock Blessings'}
            </button>
          </form>
        </div>
      ) : (
        <div className="relative z-10 mt-10 flex w-full max-w-5xl flex-col items-center gap-6">
          {/* Open, airy stats & actions bar directly over the dreamy canvas */}
          <div className="flex w-full flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-3.5 text-[1.12rem] font-semibold text-[#102946] sm:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <PillIcon type="person" className="h-4.5 w-4.5 text-[#1c3a5c]" />
                <span className="tabular-nums">
                  {items.length} {items.length === 1 ? 'Blessing' : 'Blessings'}
                </span>
              </span>

              <span className="h-4 w-px bg-[#5c7897]/55" aria-hidden="true" />

              <span className="inline-flex items-center gap-1.5">
                <PillIcon type="heart" className="h-4 w-4 text-[#1c3a5c]" />
                <span className="tabular-nums">
                  {favoriteCount} {favoriteCount === 1 ? 'Favorite' : 'Favorites'}
                </span>
              </span>

              {totalHeartsReceived > 0 && (
                <>
                  <span className="h-4 w-px bg-[#5c7897]/55" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#2e4f73]" fill="currentColor" aria-hidden="true">
                      <path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.1 0 3.7 1.1 5 2.7C13.3 6.1 14.9 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z" />
                    </svg>
                    <span className="tabular-nums">
                      {totalHeartsReceived} {totalHeartsReceived === 1 ? 'Heart' : 'Hearts'}
                    </span>
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => exportBlessingsCsv(items)}
                title={items.length === 0 ? 'No blessings to export yet' : 'Download all blessings as CSV'}
                className="blessing-gold-cta inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-[0.98rem] font-semibold text-[#faf7f2] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:translate-y-0 focus:outline-none"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Export CSV</span>
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/90 bg-white/88 px-6 py-2.5 text-[0.98rem] font-semibold text-[#122c4a] shadow-[0_6px_18px_rgba(24,44,68,0.1)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus:outline-none"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                <span>Lock</span>
              </button>
            </div>
          </div>

          {/* Delicate tiny champagne-gold bow divider */}
          <TinyBowDivider />

          {/* Centered floating filter pills with crisp inline icons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[0.96rem] font-semibold transition-all duration-300 focus:outline-none sm:px-5 ${
                    active
                      ? 'blessing-gold-cta scale-[1.03] text-[#faf7f2]'
                      : 'border border-white/90 bg-white/84 text-[#122c4a] shadow-[0_6px_16px_rgba(24,44,68,0.08)] backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white'
                  }`}
                >
                  <PillIcon
                    type={tab.icon}
                    className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#f7e7c6]' : 'text-[#2e4c6f]'}`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Sleek centered frosted search bar with soft champagne-gold rim glow */}
          <div className="relative w-full max-w-3xl">
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#233f5f]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search wishes or names..."
              className="w-full rounded-full border border-[#e6d0a4]/75 bg-white/90 py-3 pl-12 pr-10 text-[1.1rem] font-semibold text-[#0c223c] shadow-[0_10px_28px_rgba(24,44,68,0.1),0_0_16px_rgba(232,206,158,0.28)] backdrop-blur-md transition-all duration-300 placeholder:font-medium placeholder:italic placeholder:text-[#4e6985] focus:border-[#d6b67b] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#e8ce9e]/40"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#dce7f2] text-sm font-bold text-[#143050] transition hover:bg-[#c6d7e8] focus:outline-none"
              >
                &times;
              </button>
            )}
          </div>

          {actionError && (
            <p className="text-[1rem] italic font-semibold text-[#8f2424]" role="alert">
              {actionError}
            </p>
          )}

          {filteredItems.length === 0 ? (
            <div className="mt-4 w-full max-w-2xl rounded-[1.85rem] border border-white/85 bg-white/78 px-8 py-12 shadow-[0_16px_42px_rgba(24,44,68,0.1)] backdrop-blur-md">
              <p className="text-[1.22rem] italic font-semibold text-[#153456]">
                {items.length === 0
                  ? 'No blessings have been submitted yet.'
                  : 'No blessings match your current filter.'}
              </p>
            </div>
          ) : (
            <div
              className={`mt-2 grid w-full gap-6 ${
                filteredItems.length === 1
                  ? 'max-w-4xl grid-cols-1'
                  : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {filteredItems.map((item, idx) => (
                <BlessingCard
                  key={item.id}
                  item={item}
                  index={idx}
                  onFavorite={handleFavorite}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
