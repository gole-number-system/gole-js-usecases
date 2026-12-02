# 10 · Charts and data visualization

eSetu highlights **AI analytics and data visualization** as a key Gole application: dashboards, decision systems and research interfaces can show large values more compactly.

## Where Gole goes in a chart

| Chart part | Example | Effect |
| --- | --- | --- |
| Y‑axis ticks | `40000` → `[04][00][00]` | Narrower axis gutter → wider plot area |
| Data labels on bars | `41230` → 3 symbols | Labels fit above narrow bars without rotation |
| X‑axis category labels | `Mon 16`, `11/26` | Only the digits change |
| Tooltips | `₹905.40 lakh` | Value in Gole, unit/currency in UI font |
| KPI tiles | `337470` | Big numbers at a bigger size |
| Donut centre / slice labels | `38.50` | Fits inside thin slices |

## Run the demo

`Demo.tsx` draws, with no chart library:

- four KPI tiles with symbol savings,
- a 12‑month bar chart with Gole y‑ticks and data labels,
- a line chart with Gole ticks and a hover tooltip (decimal shown alongside),
- a donut chart with Gole slice labels.

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/10-charts-and-data-visualization/ (or the static build: `npm run build`, output in `out/`).

## Code (SVG)

```js
// Digits in <tspan class="g"> (Gole font), everything else in the normal font.
const svgText = (v) => Gole.goleSegments(String(v)).map((s) => s.type === "number"
  ? `<tspan class="g">${s.integer}</tspan>${s.separator}${s.fraction ? `<tspan class="g">${s.fraction}</tspan>` : ""}`
  : s.text).join("");
```

```css
svg .g { font-family: "GoleStandard"; font-variant-ligatures: common-ligatures; }
```

## Chart libraries (official packages)

**Chart.js** — `@gole-number-system/gole-adapters/chartjs`

```ts
import { GolePlugin, goleTicks, goleTooltip } from "@gole-number-system/gole-adapters/chartjs";
Chart.register(GolePlugin);               // redraws once the font has loaded
options: { scales: { y: { ticks: goleTicks({ format: { locale: "en-IN", style: "currency", currency: "INR" } }) } },
           plugins: { tooltip: goleTooltip({ decimals: 2 }) } }
```

**Apache ECharts** — `goleAxisLabel`, `goleLabel`, `goleTooltipHTML`, `goleChartReady` from `@gole-number-system/gole-adapters/echarts`.

**Recharts (React)** — `@gole-number-system/react-gole-charts`

```jsx
<BarChart data={data}>
  <GoleXAxis dataKey="day" /><GoleYAxis /><GoleTooltip />
  <Bar dataKey="parcels"><GoleLabelList dataKey="parcels" position="top" /></Bar>
</BarChart>
```

**Flutter fl_chart** — `flutter_gole_charts`: `goleSideTitles(reservedSize: …)`, `goleLineTooltipItems(context: …)`.

**Python matplotlib** — see `matplotlib_gole.py` in this folder (uses the PUA build because matplotlib does not apply OpenType ligatures).

## Notes

- Canvas‑based libraries must wait for the font to load before drawing (`document.fonts.ready`), otherwise the first frame shows plain digits.
- Where a renderer ignores ligatures, switch to the PUA build (`build: "pua"` + `GoleStandard_PUA` font).
- Keep the decimal value available in tooltips for users new to Gole.
