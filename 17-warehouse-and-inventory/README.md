# 17 · Warehouse and inventory

Supply chain management and **warehouse databases** are explicit Gole application areas on www.esetu.in: tracking, labelling, movement records and dense structured records.

## Where the numbers are

| Item | Example | Digits | Gole symbols |
| --- | --- | ---: | ---: |
| Bin location (aisle‑rack‑shelf‑bin) | `07-12-03-41` | 8 | **4 — one symbol per level** |
| EAN‑13 SKU | `8901234567893` | 13 | 7 |
| Batch / lot | `B2611-0047` | 8 | 4 |
| Expiry | `31/05/2028` | 8 | 4 |
| Stock on hand | `4380` | 4 | 2 |

**Two‑digit location codes are ideal:** if every level of the warehouse address is 00–99, each level is exactly one symbol, so a picker reads four large glyphs instead of eight small digits.

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/17-warehouse-and-inventory/ (or the static build: `npm run build`, output in `out/`). The demo is `Demo.tsx`: a large‑print bin label, a rack/shelf grid for one aisle with pick positions highlighted, and a stock table with batch numbers, expiry dates, locations and reorder alerts.

## Code

```js
binLabel.innerHTML = Gole.goleHTML("07-12-03-41");   // each run already even → no padding
sku.innerHTML      = Gole.goleHTML("8901234567893"); // keep EAN as a string
```

## Implementation tips

- Design location schemes with **two‑digit fields** (aisle 01–99, rack 01–99, …) so every field is one symbol.
- Barcodes / RFID payloads stay decimal; print Gole as the human‑readable line.
- Handheld scanner screens (often 3–4″) benefit the most — show the next pick location in Gole at a large size.
- Printing labels: see example 18 for PDF/PNG generation with the PUA build.
