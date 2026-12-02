# 14 · Scientific and astronomical numbers

The Gole paper opens with exactly this motivation: *the distance between the Earth and the Moon is 384,400,000 metres, demanding nine digits in decimal* — in Gole it is 5 symbols. eSetu also targets **research systems** and **scientific databases**.

## Examples

| Quantity | Decimal | Digits | Gole symbols |
| --- | --- | ---: | ---: |
| Earth–Moon distance (m) | 384400000 | 9 | 5 |
| Astronomical unit (m) | 149597870700 | 12 | 6 |
| Speed of light (m/s) | 299792458 | 9 | 5 |
| Light‑year (m) | 9460730472580800 | 16 | 8 |
| Avogadro constant | 602214076000000000000000 | 24 | 12 |
| 52! (deck orderings) | 80658175170943878571660636856403766975289505440883277824000000000000 | 68 | 34 |

The relative saving is always ≈ 50 %; the **absolute** saving grows with magnitude — the property eSetu describes as *"scales with magnitude"*.

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/14-scientific-and-astronomical-numbers/ (or the static build: `npm run build`, output in `out/`).

`Demo.tsx`:

1. A table of exact constants and distances (including long fractions like Planck's constant and 30 digits of π).
2. Scientific notation with Gole mantissa and exponent (`6.02214076 × 10²³` → `[06].[02][21][40][76] × 10^[23]`).
3. A BigInt explorer: `n!`, `2ⁿ` or Fibonacci(n) up to n = 2000, rendered in full in Gole with the saving.

## Code

```js
Gole.goleHTML(384400000);            // 5 symbols
Gole.goleHTML(2n ** 256n);           // BigInt works directly (78 digits → 39 symbols)
Gole.goleHTML("6.02214076") + " × 10<sup>" + Gole.goleHTML("23") + "</sup>";
```

```python
import math
from gole import gole_count
gole_count(str(math.factorial(52)))   # 34
```

## Notes

- Always pass large or exact values as **strings** or **BigInt**; floats keep only ~15–17 significant digits.
- In scientific notation keep the mantissa to the precision you need before converting — `toPrecision()` / `format(x, ".8e")`.
- For tables of measurements with uncertainties (`1.0073(5)`), each digit run is padded separately; consider formatting uncertainty in the page font.
