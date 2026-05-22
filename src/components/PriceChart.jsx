import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { formatCurrency } from '../utils/formatters'

/**
 * Custom tooltip displayed on chart hover.
 */
function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null

  return (
    <div className="bg-bg-card border border-border rounded-lg px-3 py-2 shadow-lg">
      <p className="text-xs text-slate-400 mb-0.5">{payload[0]?.payload?.label}</p>
      <p className="text-sm font-semibold text-slate-100 font-mono">
        {formatCurrency(payload[0]?.value)}
      </p>
    </div>
  )
}

/**
 * Renders a 7-day price area chart for the selected coin.
 * Falls back gracefully if sparkline data is unavailable.
 *
 * @param {{ coin: object, loading: boolean }} props
 */
export default function PriceChart({ coin, loading }) {
  if (loading) {
    return (
      <div className="bg-bg-card border border-border rounded-xl p-6 animate-pulse">
        <div className="h-4 w-40 bg-bg-hover rounded mb-6" />
        <div className="h-48 bg-bg-hover rounded" />
      </div>
    )
  }

  if (!coin) {
    return (
      <div className="bg-bg-card border border-border rounded-xl p-6 flex items-center justify-center h-64">
        <p className="text-slate-500 text-sm">Select a coin to view its chart</p>
      </div>
    )
  }

  const sparkline = coin.sparkline_in_7d?.price ?? []

  // Build chart data: one point every ~6 hours over 7 days (168 hourly points → sample every 4)
  const step = Math.max(1, Math.floor(sparkline.length / 42))
  const chartData = sparkline
    .filter((_, i) => i % step === 0)
    .map((price, i) => {
      const daysAgo = 7 - (i / (sparkline.length / step)) * 7
      const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000)
      return {
        price,
        label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit' }),
      }
    })

  const priceChange = coin.price_change_percentage_7d_in_currency ?? 0
  const isPositive = priceChange >= 0
  const strokeColor = isPositive ? '#10b981' : '#ef4444'
  const gradientId = `gradient-${coin.id}`

  return (
    <div className="bg-bg-card border border-border rounded-xl p-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <img
            src={coin.image}
            alt={coin.name}
            className="w-8 h-8 rounded-full"
            loading="lazy"
          />
          <div>
            <h2 className="text-sm font-semibold text-slate-100">
              {coin.name}
              <span className="ml-2 text-xs text-slate-500 font-normal uppercase">
                {coin.symbol}
              </span>
            </h2>
            <p className="text-xs text-slate-500">7-Day Price</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-slate-100 font-mono">
            {formatCurrency(coin.current_price)}
          </p>
          <span className={`text-xs font-medium ${isPositive ? 'text-positive' : 'text-negative'}`}>
            {isPositive ? '▲' : '▼'} {Math.abs(priceChange).toFixed(2)}% (7d)
          </span>
        </div>
      </div>

      {/* Chart */}
      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={strokeColor} stopOpacity={0.3} />
                <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1a2e4a" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: '#64748b', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval={Math.floor(chartData.length / 6)}
              tickFormatter={(v) => v.split(',')[0]}
            />
            <YAxis
              domain={['auto', 'auto']}
              tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => formatCurrency(v, true).replace('$', '')}
              width={55}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: '#243d62', strokeWidth: 1 }} />
            <Area
              type="monotone"
              dataKey="price"
              stroke={strokeColor}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              dot={false}
              activeDot={{ r: 4, fill: strokeColor, stroke: '#060d1a', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-48 flex items-center justify-center">
          <p className="text-slate-500 text-sm">Chart data unavailable</p>
        </div>
      )}
    </div>
  )
}
