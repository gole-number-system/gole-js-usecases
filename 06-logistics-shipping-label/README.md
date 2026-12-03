# 06 · Logistics: shipping labels, tracking and movement records

Logistics is eSetu's flagship Gole use case (see *Experience in Gole → Logistics* on www.esetu.in). Labels, manifests and scanners are full of long numbers: tracking/AWB numbers, PIN codes, container IDs, bag numbers, weights, timestamps.

## The problem

- Thermal labels are small (typically 4″ × 6″ / 100 × 150 mm). A 19‑digit tracking number has to be printed small to fit, which makes it harder to read for sorting staff and drivers.
- Manifests and scan logs repeat the same long IDs thousands of times.

## How Gole helps

| Field | Example | Decimal digits | Gole symbols |
| --- | --- | ---: | ---: |
| Tracking number | `1863486135148634156` | 19 | 10 |
| AWB number | `40211987345` | 11 | 6 |
| India PIN code | `500081` | 6 | 3 |
| Date | `27/11/2026` | 8 | 4 |
| Weight | `2.5 kg` | 2 | 2 (`[02].[50]`) |
| Parcel count | `1 of 3` | 2 | 2 |

Half the glyphs means the human‑readable number can be printed at **a larger font size in the same width**, or the label can carry more information. The demo measures the real rendered width saving for each field.

The **barcode / QR code is unchanged** — scanners still read the decimal (or binary) payload. Gole only changes the human‑readable line.

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/06-logistics-shipping-label/ (or build the static site with `npm run build`; output in `out/`).

`Demo.tsx` shows:

1. A complete 4″ × 6″‑style express label: date, address with house/flat numbers and PIN in Gole, a large Gole tracking number, weight, parcel count and route.
2. Live editing of tracking number, PIN, weight and parcel count.
3. A tracking‑event timeline (timestamps, hub PIN codes, scan IDs).
4. Measured width savings per field at 22 px.

## Code

```js
// Only digits change; "kg", "of", "HYD-" stay in the label font.
label.querySelector(".track").innerHTML = Gole.goleHTML("1863486135148634156"); // keep IDs as strings!
weight.innerHTML = Gole.goleHTML("2.5") + " kg";
route.innerHTML  = Gole.goleHTML("HYD-07");
```

Printing to a thermal printer usually goes through an image or PDF — see example 18 (PUA build with Pillow / ReportLab).

Python (label line for a ZPL/PDF pipeline):

```python
from gole import to_gole_pua, gole_count
tracking = "1863486135148634156"
line = to_gole_pua(tracking)      # 10 PUA characters -> draw with GoleStandard_PUA.ttf
assert gole_count(tracking) == 10
```

## Design notes

- Always keep tracking numbers as **strings** (they exceed 2^53).
- Print the plain decimal in small type under the barcode as a fallback for staff not yet trained on Gole.
- For ZPL printers, render the Gole line as a graphic field (`^GF`) from an image, or upload the TTF to the printer if it supports TrueType.
- Official Flutter sample: `ShippingLabelPage` in `gole-flutter/packages/flutter_gole_charts/example/lib/use_cases.dart`.
