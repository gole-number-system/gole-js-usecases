# 11 · Data tables and spreadsheets

Admin panels, reports, CRMs and spreadsheets are grids of numbers. With Gole, numeric columns shrink to about half their width, so more columns fit on screen without horizontal scrolling.

## Key principle: render Gole, compute in decimal

| Concern | Do this |
| --- | --- |
| Sorting | Sort on the underlying number, not the rendered text |
| Filtering / search | Match against the decimal value (the Ligature build text is still digits, so browser find‑in‑page also works) |
| Totals | Compute from the data, then render the result in Gole |
| Export (CSV) | Export decimal values; Gole is a presentation layer |

## Run the demo

`Demo.tsx` — a 16‑row customer table (ID, PIN, orders, revenue, phone, year) with click‑to‑sort headers, a live filter and a totals row. The footer counts how many digits vs. Gole symbols are on screen.

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/11-tables-and-spreadsheets/ (or the static build: `npm run build`, output in `out/`).

## Spreadsheets

Spreadsheet apps generally do not apply OpenType ligatures, so use the **PUA build**: a formula turns each digit pair into one private‑use character `U+E441 + pair`.

`build_xlsx.py` writes `gole_table.xlsx` with:

| Column | Content |
| --- | --- |
| B | The real value (long IDs stored as text — Excel numbers keep only 15 digits) |
| C | Live formula for **Excel 365 / Google Sheets** (LET + SEQUENCE) |
| D | Live formula for **Excel 2019 / LibreOffice** (no LET) — verified in LibreOffice to match column E |
| E | The same Gole text precomputed in Python |

Excel 365 / Google Sheets:

```
=LET(d, IF(ISTEXT(B2), B2, TEXT(B2, "0")), p, IF(ISODD(LEN(d)), "0" & d, d),
     CONCAT(UNICHAR(58433 + MID(p, SEQUENCE(LEN(p) / 2, , 1, 2), 2))))
```

Excel 2019 / LibreOffice (enter as an array formula, Ctrl+Shift+Enter):

```
=CONCAT(UNICHAR(58433 + MID(IF(ISODD(LEN(B2&"")), "0"&B2, B2&""),
                            ROW(INDIRECT("1:" & ROUNDUP(LEN(B2&"")/2, 0)))*2-1, 2)))
```

Single value 0–99: `=UNICHAR(58433 + A1)`. `58433` = `0xE441`.

Then install `GoleStandard_PUA.ttf` (from `@esetu-solutions/gole-number-system-fonts`, folder `fonts/PUA/`) and set the Gole column's font to **GoleStandard**. These formulas are for whole numbers.

## Grid libraries (official packages)

- **AG Grid** — `@gole-number-system/gole-adapters/ag-grid`
- **TanStack Table** — `@gole-number-system/gole-adapters/tanstack-table`

## Notes

- Keep the decimal column visible (or hidden but present) for sums, sorting and pivot tables.
- The PUA characters are not numbers: `SUM()` over the Gole column returns 0.
- Right‑align numeric columns so symbols line up by place value.
