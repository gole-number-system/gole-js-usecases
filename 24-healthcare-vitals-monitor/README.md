# 24 · Healthcare: bedside vitals monitor

Patient monitors, infusion pumps, glucometers and wearables show a few critical numbers that must be read **from across a room**. Almost every vital sign fits in one or two Gole symbols:

| Vital | Typical range | Gole symbols |
| --- | --- | ---: |
| Heart rate | 40–199 bpm | 1–2 (`78` → 1) |
| SpO₂ | 70–100 % | 1 (100 → 2) |
| Respiratory rate | 8–40 /min | 1 |
| Blood pressure | `122/78` | 2 + 1 |
| Temperature | `36.8 °C` | 2 (`[36].[80]`) |
| Glucose | 70–400 mg/dL | 1–2 |
| Infusion rate | `83 ml/h` | 1 |

Fewer glyphs at the same tile size → each glyph can be drawn larger.

## Run the demo

Run it from the repo root with `npm install && npm run dev`, then open http://localhost:3000/24-healthcare-vitals-monitor/ (or build the static site with `npm run build`; output in `out/`).

`Demo.tsx` simulates a bedside monitor: ECG and pleth waveforms, HR, SpO₂ (blinking alarm below 90 %), NIBP with MAP, RR and temperature, bed/MRN header and a medication schedule. **Simulated data; not a medical device.**

## Code

```js
hrTile.innerHTML = Gole.goleHTML(78);                                  // one symbol
bpTile.innerHTML = `${Gole.goleHTML(122)}/${Gole.goleHTML(78)}`;       // "/" stays in UI font
tempTile.innerHTML = Gole.goleHTML((36.8).toFixed(1));                 // [36].[80]
```

## Safety and regulation

Clinical displays are regulated (e.g. IEC 60601‑1‑8 for alarms, IEC 62366 usability engineering). Any change of numeral system in a clinical device needs formal usability validation with clinicians, must keep alarm semantics (colour + sound + text), and should offer an immediate decimal view. Treat this demo as a design exploration only.
