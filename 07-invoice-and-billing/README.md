# 07 · Invoices and shopping bills

Shopping bills, tax invoices and POS receipts are columns of numbers: quantities, rates, amounts, tax, totals, invoice numbers, HSN codes, timestamps. eSetu lists **Shopping Bills** among its Gole experiences.

## What changes

| Element | Example | Gole treatment |
| --- | --- | --- |
| Invoice number | `INV/2026-27/004521` | each digit run padded separately → `INV/[20][26]-[27]/[00][45][21]` |
| HSN / SAC code | `84719000` | 8 digits → 4 symbols |
| Quantity | `12` | 1 symbol |
| Price | `₹1499.00` | `₹[14][99].[00]` — the `₹` stays in the page font |
| Total | `₹12,020.66` | separators removed → `₹[01][20][20].[66]`, 4 symbols |
| Percent | `18%` | 1 symbol |

**Thousands separators are dropped in the Gole text** because each symbol already groups two digits; the accessible label and tooltip keep the locale formatting (`₹12,020.66`).

## Benefits

- Narrower amount columns → fewer wrapped lines on 58 mm / 80 mm thermal receipts (less paper).
- Right‑aligned amounts line up by symbol, not by digit.
- Totals can be printed larger.

## Run the demo

`Demo.tsx` renders a GST tax invoice and a 58 mm thermal receipt. Switch the currency (INR / USD / EUR) to see locale handling, including the comma decimal separator in `de-DE`. Hover an amount to see the locale‑formatted decimal label.

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/07-invoice-and-billing/ (or the static build: `npm run build`, output in `out/`).

## Code

```js
// 1. Format with Intl, without grouping
const text = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", useGrouping: false,
  minimumFractionDigits: 2 }).format(1234.5);              // "₹1234.50"
// 2. Convert only the digits
cell.innerHTML = Gole.goleHTML(text);                       // ₹<span class="gole">1234</span>.<span class="gole">50</span>
// Comma decimals (de-DE: "1234,50 €")
cell.innerHTML = Gole.goleHTML("1234,50 €", { decimalSeparator: "," });
```

The official `@gole-number-system/gole-core` does both steps in one call:

```js
import { goleCurrency, createGoleNumberFormat } from "@gole-number-system/gole-core";
goleCurrency(1234.5, "INR", { locale: "en-IN" });   // "₹1234.50"
const inr = createGoleNumberFormat({ style: "currency", currency: "INR", locale: "en-IN" });
inr.html(1234.5);   // digits wrapped in <span class="gole">
inr.label(1234.5);  // "₹1,234.50" for aria-label
```

## Notes

- Do money math in integer paise/cents or `Decimal`, never binary floats, before formatting.
- Keep `₹`, `$`, `€`, `%`, `GST`, `×` in the page font — the Gole font has no glyphs for them.
- Printed invoices: see example 18 for PDF generation.
