# 09 · Stock market dashboard

Trading screens are the definition of number‑dense UI: last traded price, change, percent change, volume, market cap, 52‑week range, order‑book depth and scrolling tickers. eSetu lists a **Stock Dashboard** among its Gole experiences.

## Why Gole fits

| Field | Example | Digits | Gole symbols |
| --- | --- | ---: | ---: |
| Price | `2934.55` | 6 | 3 |
| Index | `80114.25` | 7 | 4 |
| Volume | `8423105` | 7 | 4 |
| Market cap (₹ Cr) | `398400` | 6 | 3 |
| % change | `0.42` | 3 | 2 |

- More columns fit on a terminal row or a phone screen.
- Prices that tick constantly keep a stable width: two‑digit fields change symbol, not width.
- Tickers carry more instruments per second of scroll.

## Run the demo

`Demo.tsx` simulates a live market: a scrolling ticker, index cards (NIFTY 50, SENSEX, BANK NIFTY), a watchlist that flashes on each update, and a 5‑level order book. The saving line counts every number in the watchlist. **All data is simulated.**

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/09-stock-market-dashboard/ (or the static build: `npm run build`, output in `out/`).

## Code

```js
// Signs and % stay outside the Gole spans so colours and symbols render in the UI font.
const sign = (x) => (x >= 0 ? "+" : "−");
cell.innerHTML = `${sign(ch)}${Gole.goleHTML(Math.abs(ch).toFixed(2))}%`;
// Large values: compact first (crore), then Gole
cap.innerHTML = Gole.goleHTML(String(Math.round(marketCap / 1e7))) + " Cr";
```

The official `gole-core` offers `goleCompact(1234567, { locale: "en-IN" })` → `"12L"` for lakh/crore style abbreviations.

## Notes

- Use `toFixed(2)` (or your instrument's tick size) before converting so the fraction is always one symbol.
- Colour (green/red) should not be the only cue — keep the `+`/`−` sign.
- For high‑frequency updates, cache a formatter: `const fmt = Gole.createGoleFormatter({ decimals: 2 })`.
