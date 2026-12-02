# 22 · Cryptographic keys and human verification

eSetu lists **cryptography** among Gole's proposed applications ("alternative number representations for secure systems, encoding models and future cryptographic work"; the original paper mentions *cryptographic key representation*). The practical, well‑defined part today is **presentation**: helping humans read and compare very large numbers.

## Important: Gole is a notation, not encryption

Writing a number in Gole does not hide it. Anyone with the 100‑symbol table can read it, exactly like hexadecimal. Never use Gole as obfuscation, masking or a security control.

## Where it helps

| Task | Decimal | Gole |
| --- | --- | --- |
| Messaging "safety number" check (60 digits) | 12 groups of 5 digits | **6 groups of 5 symbols** |
| 256‑bit key as decimal | 77–78 digits | 39 symbols |
| RSA‑2048 modulus as decimal | 617 digits | 309 symbols |
| 6‑digit OTP | 6 digits | 3 symbols |
| Short checksum (20 digits) | 20 | 10 |

Fewer positions to compare means a faster out‑of‑band verification. Note that **hex is already denser** than decimal (64 chars for 256 bits); Gole is relevant where the established human format is decimal (safety numbers, OTPs, numeric fingerprints, account‑style codes).

## Run the demo

Run it from the repo root with `npm install && npm run dev`, then open http://localhost:3000/22-cryptography-keys-and-verification/ (or build the static site with `npm run build`; output in `out/`).

`Demo.tsx` (uses the browser's Web Crypto API):

1. A random 60‑digit safety number shown as 12 decimal groups and 6 Gole groups; *Simulate a tampered key* changes one digit and points to the group to compare.
2. A random 256‑bit key in hex, decimal and Gole.
3. A live SHA‑256 → 20‑digit decimal checksum in Gole.

## Code

```js
const big = BigInt("0x" + hex).toString();      // exact decimal of a key
el.innerHTML = Gole.goleHTML(big);               // BigInt-safe: pass the string
safety.match(/\d{10}/g).map(Gole.goleHTML);      // 6 groups of 5 symbols
```

## Notes

- Do all cryptography on bytes/integers; convert to Gole only for display.
- Verification UIs must remain usable for people who don't know Gole — show the decimal on demand.
- Claims about Gole improving cryptographic *strength* are research proposals; nothing in this example depends on them.
