# 03 · Dates and calendars

Calendar fields are already two‑digit values, so Gole is a natural fit: **day, month, century and year‑of‑century each become one symbol**.

| Field | Range | Gole symbols |
| --- | --- | --- |
| Day | 01–31 | 1 |
| Month | 01–12 | 1 |
| Year | 2026 → `[20][26]` | 2 |
| Hour / minute / second | 00–59 | 1 each |

`20/11/2026` = `[20]/[11]/[20][26]` → **8 digits, 4 symbols**.
`2026-11-30T09:05:07` → **14 digits, 7 symbols**.

## Where this helps

- Calendar grids and date pickers (each day cell is one glyph — narrower cells on mobile).
- Compact date stamps on labels, receipts, tickets, expiry dates on packaging.
- Log viewers and audit trails with long ISO timestamps.
- Unix timestamps (10 digits → 5 symbols; milliseconds 13 → 7).

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/03-dates-and-calendars/ (or build the static site with `npm run build`; output in `out/`).

`Demo.tsx` shows today's date, an ISO timestamp, a navigable month calendar in Gole, and a table of common formats with their digit → symbol counts.

## Code

```js
const pad = (n) => String(n).padStart(2, "0");
const d = new Date();
Gole.toGole(`${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`); // "30/11/2026"
Gole.goleCount("2026-11-30T09:05:07");   // 7
Gole.toGole("1.5.2026");                 // "01.05.2026"  (dotted text is not one decimal number)
Gole.toGole("1.5", { decimalSeparator: false }); // "01.05" — force a dotted date even when it looks like a decimal
```

The official `@gole-number-system/gole-core` adds a dedicated date API:

```js
import { goleDate, goleDateLabel } from "@gole-number-system/gole-core";
goleDate("2026-11-20T09:05");                                  // "20/11/2026"
goleDate(new Date(), { format: "DD.MM.YY HH:mm" });
goleDate(Date.now(), { format: { dateStyle: "medium" }, locale: "en-IN" }); // "20 Nov 2026"
```

Tokens: `YYYY YY MM DD HH hh mm ss A`, literal text in `[brackets]`. Flutter has `GoleDate(value: DateTime(...))`.

## Notes

- Always zero‑pad day and month before converting if you want a fixed width (`9` → `[09]` is automatic, but `DD` keeps columns aligned).
- `DD.MM.YY` looks like a decimal (`30.11`) — pass `decimalSeparator: false` or use the date API.
- Month and weekday *names* stay in the page font; only digits change.
