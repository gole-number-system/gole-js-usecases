# 02 · Fractions, signs and mixed text

Real data is rarely a bare integer. This example covers every rule you need for decimals, negative numbers, rounding, thousands separators and numbers embedded in sentences.

## Rules

| Case | Rule | Input → padded text | Pairs |
| --- | --- | --- | --- |
| Fraction | Pad the fraction on the **right** so its value is unchanged | `12.5` → `12.50` | `[12].[50]` |
| Leading fraction | Empty whole part becomes `00` | `.5` → `00.50` | `[00].[50]` |
| Long fraction | Each pair of fraction digits is one symbol | `0.375` → `00.3750` | `[00].[37][50]` |
| Negative | The sign stays in the page font | `-4.5` → `-04.50` | `-[04].[50]` |
| Unicode minus / plus | Kept as typed | `−4.5 °C` → `−04.50 °C` | |
| Fixed decimals | Rounded on the digits, ties away from zero | `1.005` (2 dp) → `01.01` | |
| Rounding carry | Carries can add a digit | `999.995` (2 dp) → `1000.00` | |
| Minimum width | `minPairs` pads with zero symbols | `7` (minPairs 2) → `0007` | `[00][07]` |
| Grouped number | Separators are removed when the whole string is one number | `12,34,567` → `01234567` | 4 symbols |
| Exponent | Expanded first | `1.25e3` → `1250` | |
| Mixed text | **Every run of digits is padded on its own** | `20/11/2026 9:05` → `20/11/2026 09:05` | 6 symbols |
| IP / version / dotted date | Not one number → each run separately | `192.168.1.1` → `0192.0168.01.01` | |
| Opt‑in grouping in text | `grouping: ","` | `Total 1,234.5 kg` → `Total 1234.50 kg` | |
| No decimal point | `decimalSeparator: false` | `v1.5` → `v01.05` | |
| Comma decimal (EU) | `decimalSeparator: ","` | `3,5 kg` → `03,50 kg` | |

Why separators are dropped: each Gole symbol already *is* a group of two digits, so `1,234,567` written as `[01][23][45][67]` is already chunked. Keep separators in the accessible label (`goleLabel`) instead.

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/02-fractions-signs-and-mixed-text/ (or build the static site with `npm run build`; output in `out/`). The demo is `Demo.tsx`. The top table renders every rule above live. Below it, type any sentence and toggle the `grouping` / `decimalSeparator` options to see how the text is segmented (number segments are shown as pills).

## Code

```js
Gole.toGole(12.5);                                  // "12.50"
Gole.toGole(-0.375);                                // "-00.3750"
Gole.toGole(1.005, { decimals: 2 });                // "01.01"
Gole.toGole(7, { minPairs: 2 });                    // "0007"
Gole.toGole("Bill 505-2347");                       // "Bill 0505-2347"
Gole.toGole("Total 1,234.5 kg", { grouping: "," }); // "Total 1234.50 kg"
Gole.goleSegments("−4.5 °C");
// [{type:"text",text:"−"}, {type:"number",text:"04.50",pairs:["04","50"],...}, {type:"text",text:" °C"}]
Gole.goleHTML("−4.5 °C");
// <span class="gole-number" role="img" aria-label="−4.5 °C">−<span class="gole">04</span>.<span class="gole">50</span> °C</span>
```

Python equivalents use snake_case options: `to_gole("Total 1,234.5 kg", grouping=",")`, `to_gole(7, min_pairs=2)`, `to_gole("v1.5", decimal_separator=False)`.

## Pitfalls

- Never pad the fraction on the left — `12.5` → `12.05` would change the value.
- Do not wrap the `.` or `-` in the Gole font; it has no glyph for them.
- Floats: pass strings for money (`"1.005"`) when you need exact rounding — the helper rounds on digits, not on binary floats.
- Only ASCII digits 0–9 are converted. Devanagari (`१२३`) or other native digits are left as text.
