import { useState, useEffect } from 'react'
import Header from './components/Header'
import StatCard from './components/StatCard'
import PriceChart from './components/PriceChart'
import CoinTable from './components/CoinTable'
import { useMarketData } from './hooks/useMarketData'
import { formatCurrency, formatNumber, formatPercent } from './utils/formatters'

// Icons for stat cards (inline SVG to avoid icon library dependency)
const Icons = {
  marketCap: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  ),
  volume: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
    </svg>
  ),
  dominance: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
    </svg>
  ),
  coins: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="6" /><path d="M18.09 10.37A6 6 0 1 1 10.34 18" /><path d="M7 6h1v4" /><path d="m16.71 13.88.7.71-2.82 2.82" />
    </svg>
  ),
}

export default function App() {
  const { globalData, coins, loading, error, lastUpdated, refetch } = useMarketData()
  const [selectedCoin, setSelectedCoin] = useState(null)

  // Auto-select Bitcoin once coins are loaded
  useEffect(() => {
    if (coins.length > 0 && !selectedCoin) {
      setSelectedCoin(coins[0])
    }
  }, [coins, selectedCoin])

  // Sync selected coin data on refresh (prices update)
  useEffect(() => {
    if (selectedCoin && coins.length > 0) {
      const updated = coins.find((c) => c.id === selectedCoin.id)
      if (updated) setSelectedCoin(updated)
    }
  }, [coins])

  const totalMarketCap = globalData?.total_market_cap?.usd
  const totalVolume = globalData?.total_volume?.usd
  const btcDominance = globalData?.market_cap_percentage?.btc
  const activeCryptos = globalData?.active_cryptocurrencies
  const marketCapChange = globalData?.market_cap_change_percentage_24h_usd

  return (
    <div className="min-h-screen bg-bg-primary text-slate-200">
      <Header lastUpdated={lastUpdated} onRefresh={refetch} loading={loading} />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* Error banner */}
        {error && (
          <div className="bg-red-950/50 border border-danger/30 rounded-xl px-4 py-3 flex items-center gap-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p className="text-sm text-red-300">{error}</p>
            <button
              onClick={refetch}
              className="ml-auto text-xs text-red-400 hover:text-red-200 underline underline-offset-2 transition-colors"
            >
              Try again
            </button>
          </div>
        )}

        {/* Stat Cards */}
        <section aria-label="Global Market Stats">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <StatCard
              label="Total Market Cap"
              value={formatCurrency(totalMarketCap, true)}
              change={marketCapChange}
              icon={Icons.marketCap}
              loading={loading}
            />
            <StatCard
              label="24h Volume"
              value={formatCurrency(totalVolume, true)}
              icon={Icons.volume}
              loading={loading}
            />
            <StatCard
              label="BTC Dominance"
              value={btcDominance ? `${btcDominance.toFixed(1)}%` : '—'}
              icon={Icons.dominance}
              loading={loading}
            />
            <StatCard
              label="Active Cryptocurrencies"
              value={formatNumber(activeCryptos)}
              icon={Icons.coins}
              loading={loading}
            />
          </div>
        </section>

        {/* Price Chart */}
        <section aria-label="Price Chart">
          <PriceChart coin={selectedCoin} loading={loading} />
        </section>

        {/* Coin Table */}
        <section aria-label="Coins Table">
          <CoinTable
            coins={coins}
            selectedCoin={selectedCoin}
            onSelectCoin={setSelectedCoin}
            loading={loading}
          />
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-8">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-600">
            Data provided by{' '}
            <a
              href="https://www.coingecko.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-300 transition-colors underline underline-offset-2"
            >
              CoinGecko
            </a>
          </p>
          <p className="text-xs text-slate-600">
            Built by{' '}
            <a
              href="https://isaramdev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-300 transition-colors underline underline-offset-2"
            >
              Isabel Ramirez
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
