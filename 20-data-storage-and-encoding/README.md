# 20 · Data storage and encoding

eSetu positions Gole for **data compression, memory usage and warehouse/scientific databases**. This example measures what that means byte‑for‑byte so you can choose the right representation for each layer of your system.

## Measured results

`python3 storage_analysis.py` (10 000 random 19‑digit tracking numbers, zlib level 9):

| Encoding | Raw bytes | vs ASCII | zlib bytes | vs ASCII |
| --- | ---: | ---: | ---: | ---: |
| ASCII decimal text | 190,000 | 100 % | 90,491 | 100 % |
| Gole PUA in UTF‑8 | 300,000 | 158 % | 112,710 | 125 % |
| Gole PUA in UTF‑16 | 200,000 | 105 % | 104,672 | 116 % |
| **Base‑100 bytes (1 byte per Gole symbol)** | **100,000** | **53 %** | **83,661** | **92 %** |
| Binary integer | 80,000 | 42 % | 80,031 | 88 % |

`--digits 6 --count 50000` (PIN‑code‑sized values): base‑100 = 50 %, binary = 50 %, PUA UTF‑8 = 150 %.

## What this tells you

1. **Display: Gole always halves the glyph count** (19 → 10, 6 → 3). That is where the space, ink and screen‑area savings come from.
2. **Storage as base‑100 bytes** (one byte = one Gole symbol, value 0–99) halves text storage and stays close to binary — it has the same density as packed BCD, and each byte maps directly to a glyph with no division.
3. **Do not store PUA characters as text** in databases or files: in UTF‑8 every PUA code point takes 3 bytes, so it is *larger* than the decimal digits. PUA is a rendering format.
4. **Compression narrows the gap** — zlib already exploits the low entropy of digit text.

## Recommended architecture

| Layer | Representation |
| --- | --- |
| Database / API / CSV | Decimal (or binary integers) — interoperable, sortable, searchable |
| Compact device storage / radio payloads | Base‑100 bytes when the device displays Gole; binary when it doesn't |
| UI | Ligature‑build text (padded digits) + GoleStandard font |
| Print / canvas / spreadsheets | PUA build generated at render time |

## Code

```python
from gole import gole_pairs
def pack(s: str) -> bytes:   return bytes(int(p) for p in gole_pairs(s))     # "1863486135148634156" -> 10 bytes
def unpack(b: bytes, digits: int) -> str: return "".join(f"{x:02d}" for x in b)[-digits:]
```

```js
const pack = (s) => Uint8Array.from(Gole.golePairs(s), Number);
const unpack = (b, digits) => Array.from(b, (x) => String(x).padStart(2, "0")).join("").slice(-digits);
```

`Demo.tsx` computes the same sizes live for any number you type. From the repo root run `npm install && npm run dev`, then open http://localhost:3000/20-data-storage-and-encoding/ (or the static build: `npm run build`, output in `out/`).
