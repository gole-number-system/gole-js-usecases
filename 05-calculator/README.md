# 05 · Gole Calculator and base‑100 arithmetic

A working calculator that shows its display in Gole, and a step‑by‑step view of how arithmetic works when each column holds 00–99.

## Use case

- **Calculator apps** (eSetu publishes *Gole Calculator* on Google Play): long results fit the display at a larger font size.
- **POS terminals, billing machines, weighing scales**: narrow LCDs show twice the value range in the same character cells.
- **Teaching place value**: base‑100 is easy to compare with base‑10 because every Gole column is two decimal columns.

## How Gole arithmetic works

Gole is positional, so the usual algorithms carry over — only the radix changes from 10 to 100:

```
           carry   +1  +1  +1  +1
  987654321  →   [09][87][65][43][21]
+ 123456789  →   [01][23][45][67][89]
  ─────────────────────────────────────
                 [11][11][11][11][10]   = 1111111110
```

Column by column (right to left): `21 + 89 = 110` → write `10`, carry 1; `43 + 67 + 1 = 111` → write `11`, carry 1; and so on. A carry happens only when a column exceeds **99**, so there are half as many column steps as in decimal.

Because 100 = 10², results are identical to decimal arithmetic — the demo checks every sum against `BigInt`.

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/05-calculator/ (or build the static site with `npm run build`; output in `out/`).

`Demo.tsx`:

- **Calculator** — click or type (`0‑9 . + - * / Enter Esc`). Input keys are ordinary decimal; the display and the pending operand are rendered in Gole, with the digit/symbol saving underneath.
- **Base‑100 column addition** — enter two integers of any length and watch the per‑column sums and carries in Gole symbols.

## Code

```js
// Display any result in Gole
display.innerHTML = Gole.goleHTML(String(result));

// Base-100 addition on digit pairs
function addBase100(a, b) {
  const pa = Gole.golePairs(a).map(Number), pb = Gole.golePairs(b).map(Number);
  // right-align, add column by column, carry when sum > 99
}
```

```python
from gole import gole_pairs
def add_base100(a: str, b: str) -> str:
    pa, pb = [int(p) for p in gole_pairs(a)], [int(p) for p in gole_pairs(b)]
    n = max(len(pa), len(pb)); pa = [0]*(n-len(pa)) + pa; pb = [0]*(n-len(pb)) + pb
    out, carry = [], 0
    for x, y in zip(reversed(pa), reversed(pb)):
        s = x + y + carry; out.append(s % 100); carry = s // 100
    if carry: out.append(carry)
    return "".join(f"{d:02d}" for d in reversed(out)).lstrip("0") or "0"
assert add_base100("987654321", "123456789") == "1111111110"
```

## Notes

- Floating‑point results are rounded to 10 decimal places for display. For money use exact decimals (see example 07).
- Multiplication in base 100 uses a 100 × 100 table instead of 10 × 10; computers can do it per column with integer math (this is how big‑integer libraries already work, with radix 2³² or 10⁹).
