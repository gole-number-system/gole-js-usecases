# 04 · Gole Clock — digital, analog, world time, stopwatch

Time is the most natural Gole use case. Every clock field is a value from 00 to 59 (or 00–23), so **each field is exactly one Gole symbol**:

| Display | Decimal digits | Gole symbols |
| --- | ---: | ---: |
| `HH:MM` | 4 | 2 |
| `HH:MM:SS` | 6 | 3 |
| `MM:SS.cc` (stopwatch) | 6 | 3 |
| `YYYY-MM-DD HH:MM:SS` | 14 | 7 |

eSetu ships this idea as the **Gole Clock** app (Google Play) and the `GoleTime` live‑clock widget in `flutter_gole`.

## Why it matters

- **Fixed width** — one glyph per field means the clock never jitters as digits change, without needing tabular figures.
- **Smaller displays** — watch faces, car dashboards, set‑top boxes, smart‑home panels and LED/LCD segments need half the character cells.
- **Glanceability** — a whole timestamp fits in a narrow status bar.

## Run the demo

From the repo root run `npm install && npm run dev`, then open http://localhost:3000/04-digital-and-analog-clock/ (or build the static site with `npm run build`; output in `out/`).

`Demo.tsx` contains:

1. a large digital clock (`HH:MM:SS` as 3 symbols),
2. an SVG analog dial whose hour numbers (01–12) and minute marks (05–55) are Gole symbols,
3. a world‑clock table using `Intl` time zones,
4. a stopwatch with lap times in centiseconds.

## Code

```js
const pad = (n) => String(n).padStart(2, "0");
const t = new Date();
el.innerHTML = Gole.goleHTML(`${pad(t.getHours())}:${pad(t.getMinutes())}:${pad(t.getSeconds())}`);
// → three <span class="gole"> runs, with ":" left in the page font
```

SVG: put the Gole font on `<text>` elements; each `<text>` holds a two‑digit string.

```html
<text font-family="GoleStandard" style="font-variant-ligatures:common-ligatures">12</text>
```

Flutter (official package):

```dart
import 'package:flutter_gole/flutter_gole.dart';
GoleTime();                      // live clock
Gole(value: 7, minPairs: 1);     // single number
```

Web components (official `@gole-number-system/gole-elements`): `<gole-time></gole-time>`.

## Notes

- Always pad fields to two digits before rendering so the colon positions never move.
- 12‑hour clocks: keep `AM`/`PM` in the page font.
- In canvas‑drawn clocks ligatures may not apply — use the PUA build (`Gole.toGolePUA`) there (see example 18).
