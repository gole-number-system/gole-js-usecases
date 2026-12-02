# 16 · Education and games

People need to *learn* 100 symbols before Gole pays off. eSetu tackles this with games — **Gole 2048** and **Smriti** (a memory game for recognising Gole symbols) on Google Play — and the structure of the symbols makes learning much easier than memorising 100 unrelated shapes.

## Why it is learnable

Each symbol is **main (tens) + modifier (units)**:

- Learn 10 main shapes and 10 modifier strokes = 20 components, not 100 glyphs.
- Reading a symbol = reading two decimal digits you already know.
- Zero is marked consistently (row 0 and column 0 of the table).

## What is in the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/16-education-and-games/ (or the static build: `npm run build`, output in `out/`).

`Demo.tsx` has four tabs:

| Tab | What it teaches |
| --- | --- |
| **Gole 2048** | Classic 2048 (arrow keys or swipe) with tile values and score in Gole — recognition through repetition of 02, 04, 08, 16, 32, 64, [01][28], …, [20][48] |
| **Smriti memory match** | 16 cards: 8 decimal pairs and their 8 Gole symbols; match them |
| **Symbol quiz** | One symbol, four choices. Distractors share either the main or the modifier, so you must read both parts |
| **How symbols are built** | Pick main and modifier; see the symbol, its whole row and whole column |

## Classroom ideas

- **Place value**: compare base‑10 and base‑100 columns (see example 05 for base‑100 addition with carries).
- **Number sense**: estimate magnitude by counting symbols — every extra symbol is ×100.
- **Times tables**: practise products up to 99 as single symbols.
- **Indian numbering**: lakh (1,00,000 = `[10][00][00]`) and crore (1,00,00,000 = `[10][00][00][00]`) align naturally with pairs.

## Code

```js
const sym = (n) => `<span class="gole">${Gole.goleSymbol(n)}</span>`; // one symbol 0..99
tile.innerHTML = Gole.goleHTML(2048);   // [20][48]
```

## Resources

- Gole Knowledge Base: https://www.esetu.in/gole-knowledge-base
- Apps: https://www.esetu.in/apps-with-gole (Gole 2048, Smriti, Gole Calculator, Gole Clock, Gole Scan)
