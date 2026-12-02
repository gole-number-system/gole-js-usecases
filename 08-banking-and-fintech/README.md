# 08 · Banking and fintech

Fin‑Tech is one of the primary sectors eSetu targets for Gole. Banking screens are dense with long identifiers and amounts that users must read and compare accurately.

## Numbers in a typical banking app

| Item | Example | Digits | Gole symbols |
| --- | --- | ---: | ---: |
| Account number | `50100234567891` | 14 | 7 |
| UPI transaction ID (UTR) | `433512987654` | 12 | 6 |
| Mobile number | `+91 98480 22338` | 12 | 7 (each group padded) |
| Balance | `₹184562.75` | 8 | 4 |
| Card number (16) | `4111111111111111` | 16 | 8 |
| IFSC branch code | `0001234` | 7 | 4 |
| Date‑time | `30/11/2026 14:07:33` | 14 | 7 |

## Why it helps

- **Error‑prone transcription** — copying a 14‑digit account number means tracking 14 positions; Gole halves the positions to compare (7), and each symbol carries a visibly distinct main + modifier shape.
- **Mobile layouts** — balances and statement columns fit on narrow screens without shrinking text.
- **Amount tables** — EMI schedules and statements become narrower.

## Run the demo

`Demo.tsx` shows an account card, a UPI receipt, a running‑balance statement and an EMI calculator with a yearly amortisation table — all numbers in Gole, currency symbols and narration in the page font.

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/08-banking-and-fintech/ (or the static build: `npm run build`, output in `out/`).

## Code

```js
const inr = (v) => "₹" + Gole.goleHTML(v.toFixed(2));        // "₹" stays outside the Gole spans
acctEl.innerHTML = Gole.goleHTML("50100234567891");            // IDs as strings
// EMI = P·r·(1+r)^n / ((1+r)^n − 1), r = annual% / 1200
```

## Security and compliance notes

- **Gole is a notation, not encryption or masking.** Anyone with the font (or the table) reads the number. Keep masking rules (`XXXX XXXX 1234`) for regulated data such as card numbers.
- The accessible label (`aria-label`) still contains the full decimal — apply the same masking to the label.
- Store and transmit amounts in decimal/integer form; convert only at the presentation layer.
- Keep the plain decimal available (tooltip, copy button) for customers who are unfamiliar with Gole.
