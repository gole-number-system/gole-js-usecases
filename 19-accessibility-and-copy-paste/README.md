# 19 · Accessibility, copy‑paste and search

Gole should change how a number **looks**, never what it **is**. This example covers the rules that keep Gole UIs usable for everyone — including people using screen readers, people who copy numbers into other apps, and people who are not yet familiar with Gole.

## Ligature vs PUA for accessibility

| Behaviour | Ligature build | PUA build |
| --- | --- | --- |
| Underlying text | `Order 4521, ₹1234.50` (padded digits) | private‑use characters U+E441–U+E4A4 |
| Copy / paste | digits | □ boxes in apps without the font |
| Find in page / search engines | works | does not |
| Screen readers | read digits (including padding zeros) | read nothing useful |
| Fix | `aria-label` with the decimal | **must** keep decimal in `aria-label` / `data-value` |

## Rules

1. **Use the Ligature build** on the web and in apps unless the renderer can't do ligatures.
2. **Label every Gole number** — `goleHTML()` wraps output in `<span class="gole-number" role="img" aria-label="…">`; use the *formatted* decimal as the label (`₹1,234.50`, not `0123450`).
3. **Font on digits only** — signs, units and words remain normal text that assistive tech already handles.
4. **Offer the decimal**: tooltip, long‑press, copy button, or a global "show decimal" preference (every demo page in this repo has one — it is a single CSS class).
5. **Don't use images** for numbers in HTML — they don't scale with zoom or high‑contrast modes.
6. **Validate with real users** — Gole is new; include people unfamiliar with it in testing.

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/19-accessibility-and-copy-paste/ (or the static build: `npm run build`, output in `out/`). The demo is `Demo.tsx`. It shows both builds side by side with their underlying text, a paste box that tells you what you actually copied (and decodes PUA with `fromGolePUA`), the exact HTML a screen reader receives, and UI patterns (tooltip, copy button, decimal toggle).

## Code

```js
el.innerHTML = Gole.goleHTML("Order 4521, ₹1234.50");
// <span class="gole-number" role="img" aria-label="Order 4521, ₹1234.50">Order <span class="gole">4521</span>, ₹<span class="gole">1234</span>.<span class="gole">50</span></span>

Gole.fromGolePUA("");   // "0123"
```

```css
/* user preference: show decimal everywhere */
body.show-decimal .gole { font-family: inherit; }
```

Framework packages expose the same idea: React `<Gole value={…} />`, Flutter `Gole(semanticsLabel: …)`, web component `<gole-number>` all set the accessible label for you.
