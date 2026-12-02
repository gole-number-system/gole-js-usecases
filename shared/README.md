# shared/

Python helpers for the Python examples. The Next.js site does not use this folder: it uses the official npm packages `@gole-number-system/gole-core`, `@gole-number-system/react-gole` and `@esetu-solutions/gole-number-system-fonts`.

| File | Purpose |
| --- | --- |
| `gole.py` | Gole conversion in Python (same rules as `gole-core`): `to_gole`, `to_gole_pua`, `gole_pairs`, `gole_count`, `gole_label`, `gole_segments`, `from_gole`, `from_gole_pua`, `gole_symbol`, `savings` |
| `fonts.py` | `font_path("pua" or "ligature")` returns a local GoleStandard TTF. It looks in `$GOLE_FONT_DIR`, then `shared/fonts/`, then `node_modules/` (after `npm install`), then downloads the file once from jsDelivr into `~/.cache/gole-fonts` |

`gole.py` follows the official `gole-core` behaviour. `gole.py` and `gole-core` both pass `tests/gole_vectors.json` (402 of the vectors; segment‑object and parse vectors are skipped).

Options (gole-core camelCase / Python snake_case):

| Option | Meaning |
| --- | --- |
| `decimals` / `decimals` | Fixed number of fraction digits. Rounding works on the digits, with ties going away from zero |
| `minPairs` / `min_pairs` | Minimum number of symbols in the whole part |
| `build` | `"ligature"` (default) or `"pua"` |
| `grouping` | Thousands separator to remove inside mixed text, for example `","` |
| `decimalSeparator` / `decimal_separator` | `"."` (default), `","`, or `false` to treat every run of digits as a whole number |

To work offline, run `npm install` once: the Next.js site bundles the fonts from npm, and `fonts.py` finds them in `node_modules/`.
