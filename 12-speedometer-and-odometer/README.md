# 12 · Speedometer, odometer and vehicle dashboards

eSetu demonstrates Gole on a **Speedometer** and a **Speedocounter**. Vehicle clusters, EV displays, two‑wheeler LCDs, fuel dispensers and industrial gauges all show numbers on small, power‑constrained screens.

## Why it fits

| Reading | Range | Decimal digits | Gole symbols |
| --- | --- | ---: | ---: |
| Speed | 0–99 km/h | 1–2 | **1** |
| Speed | 100–199 km/h | 3 | 2 |
| RPM (×1000) | 0.0–8.0 | 2 | 2 |
| Odometer | 999999.9 km | 7 | 4 |
| Trip meter | 9999.9 km | 5 | 3 |
| Clock | HH:MM | 4 | 2 |
| Coolant temp | 92 °C | 2 | 1 |

- **Fewer character cells** → smaller (cheaper, lower‑power) segment/dot‑matrix displays, or larger digits in the same space for glanceability at speed.
- **Rolling counters** — an odometer drum with 4 Gole wheels instead of 7 decimal wheels; each wheel has 100 positions.

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/12-speedometer-and-odometer/ (or the static build: `npm run build`, output in `out/`).

`Demo.tsx` is an animated dark‑mode cluster:

- an SVG speedometer (0–200, scale labels in Gole) with a Gole digital readout,
- a tachometer,
- a drum‑style odometer: three Gole cells for six whole digits, a red cell for the tenth,
- trip meter, range, coolant temperature and clock.

Drive with the throttle slider or ↑ / ↓. Distance runs 60× faster than real time so the counters move.

## Code

```js
// Odometer drum: one cell per digit pair
const [whole, tenth] = odo.toFixed(1).padStart(8, "0").split(".");
el.innerHTML = Gole.golePairs(whole).map((p) => `<span class="cell gole">${p}</span>`).join("")
             + `<span class="cell tenth gole">${tenth}0</span>`;   // tenth padded right → 1 symbol

// SVG gauge labels: digits in a Gole <tspan>, units outside
`<text><tspan class="g">${Gole.toGole(120)}</tspan></text>`;     // "0120" → [01][20]
```

For embedded clusters without a font engine, see example 13 (bitmap glyphs, one byte per pair).

## Safety note

Driver‑facing displays are safety‑relevant. Introduce Gole readouts alongside familiar decimal readouts first, and validate readability (glance time, error rate) with user testing before deployment.
