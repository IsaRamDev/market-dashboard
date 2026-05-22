import { useState, useEffect, useCallback, useRef } from 'react'

const BASE_URL = 'https://api.coingecko.com/api/v3'
const REFRESH_INTERVAL = 60_000 // 1 minute

/**
 * Custom hook that fetches and manages crypto market data from CoinGecko.
 * Handles polling, error states, and loading transitions.
 *
 * @returns {{ globalData, coins, loading, error, lastUpdated, refetch }}
 */
export function useMarketData() {
  const [globalData, setGlobalData] = useState(null)
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const intervalRef = useRef(null)

  const fetchData = useCallback(async (silent = false) => {
    if (!silent) setError(null)

    try {
      const [globalRes, coinsRes] = await Promise.all([
        fetch(`${BASE_URL}/global`),
        fetch(
          `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc` +
          `&per_page=20&page=1&sparkline=true&price_change_percentage=1h%2C24h%2C7d`
        ),
      ])

      if (!globalRes.ok || !coinsRes.ok) {
        throw new Error(
          globalRes.status === 429 || coinsRes.status === 429
            ? 'Rate limit reached. Data will refresh automatically in a minute.'
            : 'Failed to fetch market data. Please try again.'
        )
      }

      const [{ data: global }, coinsData] = await Promise.all([
        globalRes.json(),
        coinsRes.json(),
      ])

      setGlobalData(global)
      setCoins(coinsData)
      setLastUpdated(new Date())
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    intervalRef.current = setInterval(() => fetchData(true), REFRESH_INTERVAL)
    return () => clearInterval(intervalRef.current)
  }, [fetchData])

  return {
    globalData,
    coins,
    loading,
    error,
    lastUpdated,
    refetch: () => fetchData(),
  }
}
