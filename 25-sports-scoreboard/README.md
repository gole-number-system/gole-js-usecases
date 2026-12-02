# 25 · Sports scoreboards

Stadium boards, broadcast graphics ("bugs"), score apps and smartwatch complications all compete for space. Scores, clocks and statistics are almost all two‑digit values.

| Element | Example | Gole symbols |
| --- | --- | ---: |
| Cricket score | `187/3` | 2 + 1 |
| Overs | `31.2` | 2 (`[31].[02]` — overs are *not* decimals, see below) |
| Run rate | `5.99` | 2 |
| Required | `need 125 off 112` | 2 + 2 |
| Football score | `2 – 1` | 1 + 1 |
| Match clock | `67:12` | 2 |
| Possession | `54% – 46%` | 1 + 1 |
| Attendance | `28415` | 3 |

## Run the demo

Run it from the repo root with `npm install && npm run dev`, then open http://localhost:3000/25-sports-scoreboard/ (or build the static site with `npm run build`; output in `out/`).

`Demo.tsx` — a cricket scoreboard (click *Bowl next ball* to simulate deliveries; batting card with strike rates) and a football board with a running match clock.

## Code

```js
score.innerHTML = `${Gole.goleHTML(runs)}/${Gole.goleHTML(wickets)}`;
// Overs "31.2" means 31 overs + 2 balls, not 31.20 — pad each part as a whole number:
overs.innerHTML = Gole.goleHTML("31.2", { decimalSeparator: false });   // [31].[02]
clock.innerHTML = Gole.goleHTML("67:12");                                // [67]:[12]
```

## Notes

- Domain notations that *look* like decimals (overs, version numbers, chapter.verse) need `decimalSeparator: false`; otherwise `31.2` would be read as 31.20.
- Broadcast graphics are usually rendered by engines that support OpenType ligatures; if not, use the PUA build.
