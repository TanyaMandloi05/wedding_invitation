/**
 * Minimal frosted-glass floating music control button fixed cleanly at the top.
 * Shows animated sound bars while playing and lets guests play/pause anytime.
 */
export function MusicToggle({ isPlaying, isVisible, onToggle }) {
  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      aria-pressed={isPlaying}
      className="fixed left-5 top-5 z-[60] inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#8ba3bd]/35 bg-[#faf7f2]/76 px-3.5 py-2 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[#324961] shadow-[0_6px_20px_rgba(44,64,86,0.08)] backdrop-blur-md transition-all duration-500 hover:border-[#5f7b99]/50 hover:bg-[#faf7f2]/95 hover:text-[#1e3145] focus:outline-none sm:left-8 sm:top-7 sm:px-4 sm:py-2 sm:text-[0.68rem]"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {isPlaying ? (
        <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
          <span className="eq-bar-1 h-full w-[2px] rounded-full bg-[#435d78]" />
          <span className="eq-bar-2 h-full w-[2px] rounded-full bg-[#435d78]" />
          <span className="eq-bar-3 h-full w-[2px] rounded-full bg-[#435d78]" />
        </span>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 text-[#435d78]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
        </svg>
      )}
      <span>{isPlaying ? 'Pause' : 'Play'}</span>
    </button>
  );
}
