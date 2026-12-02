# 15 · Identifiers: phone numbers, IDs, tickets, IPs and versions

Identifiers are numbers people **read, compare, dictate and copy** — not numbers they calculate with. Shorter representations mean fewer positions to check.

## Examples (sample values are fictitious)

| Identifier | Decimal | Digits | Gole symbols |
| --- | --- | ---: | ---: |
| Mobile (India) | `+91 98480 22338` | 12 | 7 (each group padded) |
| Mobile, no spaces | `9848022338` | 10 | 5 |
| 12‑digit national ID | `2345 6789 0123` | 12 | 6 |
| Railway PNR | `4521367890` | 10 | 5 |
| IMEI | `490154203237518` | 15 | 8 |
| ISBN‑13 | `978-81-7371-146-6` | 13 | 8 |
| IPv4 | `192.168.10.254` | 11 | 7 (`[01][92].[01][68].[10].[02][54]`) |
| Version | `v12.4.1023` | 7 | 4 |
| Vehicle registration | `TS 09 EA 4521` | 6 | 3 |

**Tip:** spaces and dashes split an identifier into separate digit runs, and each run is padded on its own. Grouping into **even‑length** chunks (`98 48 02 23 38`) avoids padding zeros; or remove separators before converting (`9848022338` → 5 symbols).

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/15-identifiers-phones-ids-and-codes/ (or the static build: `npm run build`, output in `out/`).

`Demo.tsx` shows a table of identifier types, a contact card, an OTP entry box (6 digits → 3 Gole boxes) and a Luhn check‑digit validator that runs on the decimal while displaying Gole.

## Code

```js
Gole.goleHTML("+91 98480 22338");      // letters, +, spaces untouched
Gole.goleLabel("+91 98480 22338");     // "+91 98480 22338" for aria-label
// OTP boxes: one box per pair
"482915".match(/\d\d/g);               // ["48","29","15"] → 3 Gole symbols
```

## Notes

- **Validation and storage stay decimal.** Check digits (Luhn, Verhoeff, ISBN mod‑11) run on the original digits.
- Dictation: Gole symbols can be read aloud pair‑wise ("ninety‑eight, forty‑eight, …"); eSetu publishes a pronunciation guide in the Gole Knowledge Base.
- Gole does not hide identifiers. Mask sensitive IDs (national ID, card) exactly as you would in decimal.
- Input fields: let people type decimal digits and show the Gole rendering alongside (the official `GoleTextField` / `GoleInput` components do this).
