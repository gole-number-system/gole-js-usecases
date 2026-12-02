# 01 · Decimal → Gole converter

The starting point for every other example: take any decimal number, split it into digit pairs, and show each pair as one Gole symbol.

![type](https://img.shields.io/badge/type-fundamentals-blue) ![demo](https://img.shields.io/badge/demo-Demo.tsx-orange)

## What the Gole Number System is

Gole is a **base‑100** positional number system. Decimal has 10 symbols (0–9); Gole has **100 symbols, one for every value 00–99**. Because 100 = 10², every Gole symbol stands for exactly **one pair of decimal digits**, so:

- converting is just **grouping** — no division, no multiplication;
- a number with *n* decimal digits needs **⌈n / 2⌉ Gole symbols** (about half).

Each symbol has two parts:

| Part | Encodes | Example (35) |
| --- | --- | --- |
| **Main** shape | first digit of the pair (tens) | main 3 |
| **Modifier** stroke | second digit of the pair (units) | modifier 5 |

10 main shapes × 10 modifiers = 100 symbols. The demo page draws the full 10 × 10 table.

## Conversion rules

| Step | Rule | Example |
| --- | --- | --- |
| 1 | Whole part with an odd number of digits → add one `0` on the **left** | `123` → `0123` |
| 2 | Fraction with an odd number of digits → add one `0` on the **right** | `12.5` → `12.50` |
| 3 | Read two digits at a time from the left | `0123` → `[01][23]` |
| 4 | Each pair → one Gole symbol | 2 symbols |
| 5 | Signs, separators, units, letters stay as they are | `-4.5 kg` → `-[04].[50] kg` |

Worked examples:

| Decimal | Pairs | Decimal digits | Gole symbols |
| --- | --- | ---: | ---: |
| `7` | `[07]` | 1 | 1 |
| `35` | `[35]` | 2 | 1 |
| `123` | `[01][23]` | 3 | 2 |
| `2026` | `[20][26]` | 4 | 2 |
| `1,00,000` | `[10][00][00]` | 6 | 3 |
| `384400000` (Earth–Moon, m) | `[03][84][40][00][00]` | 9 | 5 |
| `1863486135148634156` | `[01][86][34][86][13][51][48][63][41][56]` | 19 | 10 |

Going back is the reverse: write each symbol as its two digits and join them (`[01][23]` → `0123` = 123).

## Two font builds

The symbols are drawn by the official **GoleStandard** font (`@esetu-solutions/gole-number-system-fonts`).

| | Ligature build (default) | PUA build |
| --- | --- | --- |
| Text in the document | Padded digits `0123` | One Private Use Area character per pair: U+E441 + n |
| How it renders | OpenType ligature joins each pair | Direct glyph mapping |
| Copy / paste, search, screen readers | Still plain digits | PUA characters — keep the decimal alongside |
| Use when | Web, apps, most UIs | Canvas, some PDF tools, letter‑spaced text |

PUA code point for pair *n* = `0xE441 + n` (00 → U+E441 … 99 → U+E4A4).

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/01-decimal-to-gole-converter/ (the demo is `Demo.tsx`). Type a number or click one of the presets. The page shows:

- the decimal and the Gole rendering side by side,
- the padded text, the pairs, the PUA code points,
- the symbol saving,
- the full 00–99 symbol table.

Tick **Show decimal digits** in the header to drop the Gole font and see the padded digits underneath.

## Code

```ts
// npm: @gole-number-system/gole-core (this site uses it; see Demo.tsx)
import { toGole, golePairs, goleCount, toGolePUA, fromGole, goleSymbol } from "@gole-number-system/gole-core";
toGole(123);                     // "0123"   (Ligature build text)
golePairs("1863486135148634156"); // ["01","86","34","86","13","51","48","63","41","56"]
goleCount("1863486135148634156"); // 10
toGolePUA(123);                  // "\uE442\uE458" (PUA build: one character per pair)
fromGole("0123");                // 123
goleSymbol(35);                  // "35" → one glyph in GoleStandard
```

```python
# python3 convert.py 123 12.5 1863486135148634156
from gole import to_gole, gole_pairs, gole_count, from_gole
to_gole(123)          # '0123'
gole_pairs(12.5)      # ['12', '50']
from_gole("0123")     # Decimal('123.0')
```

`convert.py` in this folder is a small command‑line converter.

## Things to remember

- Apply the Gole font **to digits only** — the font has no glyphs for `.`, `-`, `₹`, letters.
- Pass very long numbers (IDs, tracking numbers) as **strings**; JavaScript numbers lose digits above 2^53.
- `letter-spacing` disables ligatures; use the PUA build if you need spacing.

## Official resources

- Fonts: https://github.com/esetu-solutions/gole-number-system-fonts
- JS packages: https://github.com/gole-number-system/gole-js
- Online converter: https://www.esetu.in/experience-in-gole/decimal-to-gole-conversion
- Paper: Ravi Revelly, *Rise of the Gole Number System*, IJAM 5(1), 2025, doi:10.54105/ijam.A1194.05010425
