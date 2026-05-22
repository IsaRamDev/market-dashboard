import { formatTime } from '../utils/formatters'

/**
 * App header with branding, live indicator, last-updated time, and refresh button.
 */
export default function Header({ lastUpdated, onRefresh, loading }) {
  return (
    <header className="border-b border-border sticky top-0 z-50 bg-bg-primary/80 backdrop-blur-sm">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent-blue/20 border border-accent-blue/30 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-semibold text-slate-100 leading-none">
              Market Dashboard
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">Crypto Overview</p>
          </div>
        </div>

        {/* Right side: live indicator + last updated + refresh */}
        <div className="flex items-center gap-4">
          {/* Live indicator */}
          <div className="hidden sm:flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
            </span>
            <span className="text-xs text-slate-400 font-mono">LIVE</span>
          </div>

          {/* Last updated */}
          {lastUpdated && (
            <span className="hidden md:block text-xs text-slate-500 font-mono">
              Updated {formatTime(lastUpdated)}
            </span>
          )}

          {/* Refresh button */}
          <button
            onClick={onRefresh}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs text-slate-400 hover:text-slate-200 hover:border-border-light hover:bg-bg-card transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Refresh data"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={loading ? 'animate-spin' : ''}
            >
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
            Refresh
          </button>
        </div>

      </div>
    </header>
  )
}
