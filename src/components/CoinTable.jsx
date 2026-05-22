import { useState, useMemo } from 'react'
import Sparkline from './Sparkline'
import { formatCurrency, formatPercent, formatNumber, getChangeColor } from '../utils/formatters'

const SORT_OPTIONS = [
  { key: 'market_cap_rank', label: '#' },
  { key: 'current_price', label: 'Price' },
  { key: 'price_change_percentage_1h_in_currency', label: '1h %' },
  { key: 'price_change_percentage_24h_in_currency', label: '24h %' },
  { key: 'price_change_percentage_7d_in_currency', label: '7d %' },
  { key: 'market_cap', label: 'Market Cap' },
  { key: 'total_volume', label: 'Volume (24h)' },
]

/**
 * Sortable, searchable table of the top 20 coins by market cap.
 * Clicking a row selects the coin for the price chart.
 */
export default function CoinTable({ coins, selectedCoin, onSelectCoin, loading }) {
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState('market_cap_rank')
  const [sortDir, setSortDir] = useState('asc')

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir(key === 'market_cap_rank' ? 'asc' : 'desc')
    }
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return coins
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        const valA = a[sortKey] ?? 0
        const valB = b[sortKey] ?? 0
        return sortDir === 'asc' ? valA - valB : valB - valA
      })
  }, [coins, search, sortKey, sortDir])

  // Skeleton rows
  if (loading) {
    return (
      <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border">
          <div className="h-9 w-64 bg-bg-hover rounded-lg animate-pulse" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <tbody>
              {Array.from({ length: 10 }).map((_, i) => (
                <tr key={i} className="border-b border-border/50">
                  {Array.from({ length: 8 }).map((_, j) => (
                    <td key={j} className="px-4 py-3">
                      <div className="h-4 bg-bg-hover rounded animate-pulse" style={{ width: `${50 + Math.random() * 50}%` }} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-bg-card border border-border rounded-xl overflow-hidden animate-fade-in">
      {/* Search bar */}
      <div className="p-4 border-b border-border flex items-center justify-between gap-4 flex-wrap">
        <h2 className="text-sm font-semibold text-slate-200">Top 20 by Market Cap</h2>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search coin..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-bg-primary border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-accent-blue transition-colors w-48"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {SORT_OPTIONS.map(({ key, label }) => (
                <th
                  key={key}
                  onClick={() => handleSort(key)}
                  className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300 select-none whitespace-nowrap transition-colors"
                >
                  <span className="flex items-center gap-1">
                    {label}
                    {sortKey === key && (
                      <span className="text-accent-blueLight">
                        {sortDir === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </span>
                </th>
              ))}
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider whitespace-nowrap">
                7d Chart
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider whitespace-nowrap">
                Name
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-10 text-center text-slate-500">
                  No coins match "{search}"
                </td>
              </tr>
            ) : (
              filtered.map((coin) => {
                const isSelected = selectedCoin?.id === coin.id
                const change24h = coin.price_change_percentage_24h_in_currency
                const change1h = coin.price_change_percentage_1h_in_currency
                const change7d = coin.price_change_percentage_7d_in_currency

                return (
                  <tr
                    key={coin.id}
                    onClick={() => onSelectCoin(coin)}
                    className={`border-b border-border/50 cursor-pointer transition-colors duration-100 ${
                      isSelected
                        ? 'bg-accent-blue/10 border-accent-blue/20'
                        : 'hover:bg-bg-hover'
                    }`}
                  >
                    {/* Rank */}
                    <td className="px-4 py-3 text-slate-500 font-mono text-xs">
                      {coin.market_cap_rank}
                    </td>

                    {/* Price */}
                    <td className="px-4 py-3 font-mono font-medium text-slate-100 whitespace-nowrap">
                      {formatCurrency(coin.current_price)}
                    </td>

                    {/* 1h % */}
                    <td className={`px-4 py-3 font-mono text-xs whitespace-nowrap ${getChangeColor(change1h)}`}>
                      {formatPercent(change1h)}
                    </td>

                    {/* 24h % */}
                    <td className={`px-4 py-3 font-mono text-xs whitespace-nowrap ${getChangeColor(change24h)}`}>
                      {formatPercent(change24h)}
                    </td>

                    {/* 7d % */}
                    <td className={`px-4 py-3 font-mono text-xs whitespace-nowrap ${getChangeColor(change7d)}`}>
                      {formatPercent(change7d)}
                    </td>

                    {/* Market Cap */}
                    <td className="px-4 py-3 font-mono text-xs text-slate-300 whitespace-nowrap">
                      {formatCurrency(coin.market_cap, true)}
                    </td>

                    {/* Volume */}
                    <td className="px-4 py-3 font-mono text-xs text-slate-400 whitespace-nowrap">
                      {formatCurrency(coin.total_volume, true)}
                    </td>

                    {/* Sparkline */}
                    <td className="px-4 py-3">
                      <Sparkline
                        data={coin.sparkline_in_7d?.price}
                        positive={(change7d ?? 0) >= 0}
                      />
                    </td>

                    {/* Name */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <img
                          src={coin.image}
                          alt={coin.name}
                          className="w-6 h-6 rounded-full flex-shrink-0"
                          loading="lazy"
                        />
                        <div>
                          <p className="font-medium text-slate-200">{coin.name}</p>
                          <p className="text-xs text-slate-500 uppercase">{coin.symbol}</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border flex items-center justify-between">
        <p className="text-xs text-slate-500">
          Showing {filtered.length} of {coins.length} coins
        </p>
        <p className="text-xs text-slate-600">
          Data: CoinGecko API · Prices in USD
        </p>
      </div>
    </div>
  )
}
