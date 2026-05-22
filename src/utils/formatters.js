/**
 * Formats a number as USD currency, using compact notation for large values.
 * @param {number} value
 * @param {boolean} compact - Use B/M suffix for large numbers
 */
export function formatCurrency(value, compact = false) {
  if (value == null) return '—'

  if (compact) {
    if (value >= 1_000_000_000_000)
      return `$${(value / 1_000_000_000_000).toFixed(2)}T`
    if (value >= 1_000_000_000)
      return `$${(value / 1_000_000_000).toFixed(2)}B`
    if (value >= 1_000_000)
      return `$${(value / 1_000_000).toFixed(2)}M`
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 6 : 2,
  }).format(value)
}

/**
 * Formats a percentage value with a + sign for positive numbers.
 * @param {number} value
 */
export function formatPercent(value) {
  if (value == null) return '—'
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}

/**
 * Formats a large number with compact notation (B, M, K).
 * @param {number} value
 */
export function formatNumber(value) {
  if (value == null) return '—'
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)}B`
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`
  if (value >= 1_000) return `${(value / 1_000).toFixed(2)}K`
  return value.toLocaleString()
}

/**
 * Formats a Date object as a human-readable time string.
 * @param {Date} date
 */
export function formatTime(date) {
  if (!date) return ''
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

/**
 * Returns Tailwind color classes based on whether a value is positive or negative.
 * @param {number} value
 */
export function getChangeColor(value) {
  if (value == null) return 'text-slate-400'
  return value >= 0 ? 'text-positive' : 'text-negative'
}
