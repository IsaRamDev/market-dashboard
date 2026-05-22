/**
 * Displays a single market stat with label, value, and an optional change badge.
 */
export default function StatCard({ label, value, change, icon, loading }) {
  if (loading) {
    return (
      <div className="bg-bg-card border border-border rounded-xl p-4 animate-pulse">
        <div className="h-3 w-20 bg-bg-hover rounded mb-3" />
        <div className="h-6 w-28 bg-bg-hover rounded mb-2" />
        <div className="h-3 w-16 bg-bg-hover rounded" />
      </div>
    )
  }

  const isPositive = change == null || change >= 0

  return (
    <div className="bg-bg-card border border-border rounded-xl p-4 hover:border-border-light hover:glow-blue transition-all duration-200 animate-slide-up">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          {label}
        </span>
        <div className="w-7 h-7 rounded-lg bg-accent-blue/10 flex items-center justify-center text-accent-blueLight">
          {icon}
        </div>
      </div>

      <p className="text-xl font-semibold text-slate-100 font-mono mb-1">
        {value}
      </p>

      {change != null && (
        <span
          className={`inline-flex items-center gap-1 text-xs font-medium px-1.5 py-0.5 rounded-md ${
            isPositive ? 'bg-positive text-success' : 'bg-negative text-danger'
          }`}
        >
          {isPositive ? '▲' : '▼'}
          {Math.abs(change).toFixed(2)}%
        </span>
      )}
    </div>
  )
}
