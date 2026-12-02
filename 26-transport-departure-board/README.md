# 26 · Transport: departure boards and tickets

Railway, airport and bus displays are long rows of numbers — times, train and flight numbers, platforms, gates, delays — read by many people from a distance. The official Flutter example app also includes a *Departures* tab.

| Field | Example | Digits | Gole symbols |
| --- | --- | ---: | ---: |
| Time | `09:55` | 4 | 2 |
| Train number | `12723` | 5 | 3 |
| Flight | `AI 2803` | 4 | 2 |
| Platform / gate | `7`, `21A` | 1–2 | 1 |
| Delay | `35 min` | 2 | 1 |
| PNR | `4521367890` | 10 | 5 |
| Coach / berth | `B4 / 37` | 3 | 2 |

## Run the demo

Run it from the repo root with `npm install && npm run dev`, then open http://localhost:3000/26-transport-departure-board/ (or build the static site with `npm run build`; output in `out/`).

`Demo.tsx` — a railway departures board, an airport departures board (both with live clocks and delay status) and a printed‑style train ticket.

## Code

```js
row.innerHTML = `<td>${Gole.goleHTML("09:55")}</td><td>${Gole.goleHTML("12723")}</td><td>Chennai Central</td>`;
Gole.goleHTML("AI 2803");      // airline code untouched, digits → [28][03]
Gole.goleHTML("21A");          // gate: [21]A
```

## Notes

- LED/flip‑dot boards with fixed character cells benefit most: a 4‑cell field can show `HH:MM` as 2 Gole cells + colon, leaving room for more columns.
- Keep destination names, airline codes and status words in a high‑legibility text font.
- Announcements (audio) continue in spoken decimal; the display label (`aria-label`) provides the same text for screen readers and kiosks.
