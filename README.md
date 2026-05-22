# 📊 Market Dashboard

A real-time cryptocurrency market dashboard built with React, Recharts, and the CoinGecko public API. Designed as a production-quality frontend data application.

**[Live Demo →](https://your-vercel-url.vercel.app)** &nbsp;|&nbsp; **[Portfolio →](https://isaramdev.com)**

---

## Features

- **Real-time data** — auto-refreshes every 60 seconds via CoinGecko's public API
- **Global market stats** — total market cap, 24h volume, BTC dominance, active coins
- **Interactive 7-day area chart** — click any row to view its price history
- **Sortable, searchable table** — sort by price, % change, market cap, volume
- **Mini sparklines** — lightweight SVG sparklines in each row (no extra chart library)
- **Graceful error handling** — rate limit detection, retry logic, loading skeletons
- **Responsive** — works on mobile, tablet, and desktop
- **Accessibility** — semantic HTML, ARIA labels, keyboard-navigable

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| UI Framework | React 18 | Hooks, concurrent features, ecosystem |
| Build Tool | Vite | Fast HMR, optimized builds |
| Styling | Tailwind CSS | Utility-first, consistent design tokens |
| Charts | Recharts | Composable, React-native chart primitives |
| Data | CoinGecko API | Free, no auth required for public endpoints |

---

## Architecture Decisions

### Custom `useMarketData` hook
All data fetching is encapsulated in a single custom hook. This keeps `App.jsx` clean (just layout/state), makes the data layer independently testable, and isolates the polling logic in one place. The hook runs parallel `Promise.all` fetches to minimize total wait time.

### Lightweight sparklines vs. Recharts for mini charts
The coin table renders up to 20 rows. Using Recharts `<LineChart>` in each row would mount 20 chart instances simultaneously — expensive. Instead, mini sparklines are plain `<polyline>` SVG elements computed directly from the API's sparkline array. The full Recharts `<AreaChart>` is only rendered once (for the selected coin).

### 60-second polling instead of WebSocket
CoinGecko's free tier doesn't provide a WebSocket endpoint. The 60-second interval is a deliberate tradeoff: fresh enough for market awareness, conservative enough to avoid rate limiting (30 req/min on free tier).

### Tailwind CSS custom tokens
Colors, backgrounds, and borders are defined as custom Tailwind tokens in `tailwind.config.js` rather than hardcoded hex values. This ensures consistency across all components and makes a theme change a one-line edit.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

The app runs on `http://localhost:5173` by default.

> **Note:** CoinGecko's free API allows ~30 requests/minute. If you hit a rate limit, the dashboard will display a friendly message and retry automatically on the next interval.

---

## Project Structure

```
src/
├── components/
│   ├── Header.jsx       # App bar with live indicator and refresh
│   ├── StatCard.jsx     # Global market metric card
│   ├── PriceChart.jsx   # 7-day area chart (Recharts)
│   ├── CoinTable.jsx    # Sortable/searchable coins table
│   └── Sparkline.jsx    # Lightweight SVG mini chart
├── hooks/
│   └── useMarketData.js # Data fetching, polling, error handling
├── utils/
│   └── formatters.js    # Number, currency, and date formatters
├── App.jsx              # Root layout and state
├── main.jsx             # Entry point
└── index.css            # Tailwind base + global styles
```

---

## Potential Next Steps

- [ ] Add portfolio tracker (enter holdings, see total value)
- [ ] Persist selected coin to `localStorage`
- [ ] Add candlestick chart option using OHLC data
- [ ] Unit tests with Vitest + React Testing Library
- [ ] Dark/light theme toggle

---

## License

MIT
