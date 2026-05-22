/**
 * Renders a lightweight SVG sparkline from an array of price points.
 * Uses a polyline — no external chart library needed, keeping table render fast.
 *
 * @param {{ data: number[], positive: boolean }} props
 */
export default function Sparkline({ data, positive }) {
  if (!data || data.length < 2) return <span className="text-slate-600">—</span>

  const W = 80
  const H = 32
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1

  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * W
      const y = H - ((v - min) / range) * (H - 4) - 2
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  const color = positive ? '#10b981' : '#ef4444'

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      aria-hidden="true"
      className="overflow-visible"
    >
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
