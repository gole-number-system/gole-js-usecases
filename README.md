# Gole Number System — Use‑Case Examples

**26 runnable examples showing where and how to use the Gole Number System™**, the base‑100 numeral system from [eSetu Solutions](https://www.esetu.in). Each folder is one use case with a detailed README and a React demo. The demos run as one Next.js site. Several folders also include Python, C or framework code.

> Gole is base 100: one symbol for each value 00–99, so every symbol stands for one pair of decimal digits. A number with *n* digits needs ⌈n/2⌉ symbols. `1863486135148634156` is 19 digits and 10 Gole symbols.

## Quick start

Needs Node.js 20.9 or later.

```sh
cd gole_number_examples
npm install
npm run dev                         # then open http://localhost:3000
```

Every page has a **Show decimal digits** switch in the header, so you can compare Gole with ordinary digits.

### Static build and GitHub Pages

`npm run build` writes a fully static site (HTML, CSS, JS and the font files) to `out/`. It needs no server code and no CDN. Preview it with `npm start`.

Pushing to `main` publishes the site to GitHub Pages through [`.github/workflows/pages.yml`](.github/workflows/pages.yml). One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. The site is then at `https://gole-number-system.github.io/gole-js-usecases/`. To build for that path locally, run `BASE_PATH=/gole-js-usecases npm run build`.

### Packages used

| Package | Used for |
| --- | --- |
| [`@esetu-solutions/gole-number-system-fonts`](https://www.npmjs.com/package/@esetu-solutions/gole-number-system-fonts) | GoleStandard font, Ligature and PUA builds. Bundled into the site; the Python scripts also read it from `node_modules/` |
| [`@gole-number-system/gole-js`](https://www.npmjs.com/package/@gole-number-system/gole-js) | Source of `@gole-number-system/gole-core` (conversion) and `@gole-number-system/react-gole` (`<Gole>`, `<GoleText>`, `<GoleSymbol>`) |

`gole-core` and `react-gole` are not yet on npm as separate packages, only inside the `gole-js` source bundle. `tsconfig.json` maps their names to that source and `next.config.ts` compiles it. The demos already import the official names, so switching to the separate packages later only means changing those two files and `package.json`.

## The examples

| # | Use case | What's inside |
| --- | --- | --- |
| 01 | [Decimal → Gole converter](01-decimal-to-gole-converter/) | Rules, step‑by‑step conversion, full 00–99 symbol table, CLI converter |
| 02 | [Fractions, signs and mixed text](02-fractions-signs-and-mixed-text/) | Padding rules, rounding, grouping, dates/IPs inside text |
| 03 | [Dates and calendars](03-dates-and-calendars/) | Month calendar, ISO timestamps, Unix time |
| 04 | [Digital and analog clock](04-digital-and-analog-clock/) | Gole Clock: digital, SVG dial, world clock, stopwatch |
| 05 | [Calculator](05-calculator/) | Working calculator and base‑100 column addition with carries |
| 06 | [Logistics shipping label](06-logistics-shipping-label/) | 4″×6″ label, tracking timeline, measured width savings |
| 07 | [Invoices and billing](07-invoice-and-billing/) | GST invoice, 58 mm receipt, INR/USD/EUR locales |
| 08 | [Banking and fintech](08-banking-and-fintech/) | Account card, UPI receipt, statement, EMI schedule |
| 09 | [Stock market dashboard](09-stock-market-dashboard/) | Ticker, indices, live watchlist, order book |
| 10 | [Charts and data visualization](10-charts-and-data-visualization/) | SVG bar/line/donut charts, KPI tiles, matplotlib script |
| 11 | [Tables and spreadsheets](11-tables-and-spreadsheets/) | Sortable table; Excel/Sheets/LibreOffice formulas; `.xlsx` builder |
| 12 | [Speedometer and odometer](12-speedometer-and-odometer/) | Animated vehicle cluster with gauges and drum odometer |
| 13 | [IoT and embedded displays](13-iot-and-embedded-displays/) | OLED/LCD meters, C99 library, glyph‑bitmap generator |
| 14 | [Scientific and astronomical numbers](14-scientific-and-astronomical-numbers/) | Constants, scientific notation, BigInt explorer |
| 15 | [Identifiers: phones, IDs, codes](15-identifiers-phones-ids-and-codes/) | Phone, PNR, IMEI, IP, version, OTP boxes, Luhn check |
| 16 | [Education and games](16-education-and-games/) | Gole 2048, Smriti memory match, quiz, symbol builder |
| 17 | [Warehouse and inventory](17-warehouse-and-inventory/) | Bin labels, pick grid, stock table |
| 18 | [Print, PDF, canvas and images](18-print-pdf-and-images/) | Canvas → PNG, print CSS, ReportLab PDF, Pillow PNG |
| 19 | [Accessibility and copy‑paste](19-accessibility-and-copy-paste/) | ARIA labels, Ligature vs PUA copy behaviour, UI patterns |
| 20 | [Data storage and encoding](20-data-storage-and-encoding/) | Measured byte sizes: ASCII vs PUA vs base‑100 vs binary |
| 21 | [AI agents and MCP server](21-ai-agents-and-mcp-server/) | Render AI output in Gole; Python MCP server and test client |
| 22 | [Cryptographic keys and verification](22-cryptography-keys-and-verification/) | Safety numbers, 256‑bit keys, hash checksums |
| 23 | [Framework integrations](23-framework-integrations/) | React, Vue, Angular, Svelte, web components, Tailwind, React Native, Flutter, Django/Jinja |
| 24 | [Healthcare vitals monitor](24-healthcare-vitals-monitor/) | Bedside monitor with waveforms and vitals |
| 25 | [Sports scoreboard](25-sports-scoreboard/) | Cricket and football boards |
| 26 | [Transport departure board](26-transport-departure-board/) | Railway and airport boards, ticket |

## How Gole works, in one minute

| Step | Rule | Example |
| --- | --- | --- |
| 1 | If the whole part has an odd number of digits, add a `0` on the **left** | `123` → `0123` |
| 2 | If the fraction has an odd number of digits, add a `0` on the **right** | `12.5` → `12.50` |
| 3 | Read the digits in pairs; each pair is one symbol | `[01][23]`, `[12].[50]` |
| 4 | Each symbol = **main** shape (tens digit) + **modifier** stroke (units digit) | 35 = main 3 + modifier 5 |
| 5 | Signs, separators, units and words don't change | `-4.5 kg` → `-[04].[50] kg` |

The **GoleStandard** font comes in two builds:

- **Ligature**: the text stays as padded digits and the font joins each pair. Copy, search and screen readers keep working. Use this one by default.
- **PUA**: one private‑use character per pair (`U+E441 + n`). Use it for canvas, spreadsheets, ReportLab, Pillow and matplotlib.

## Repository layout

```
app/
  layout.tsx       Root layout: font import, sidebar, "Show decimal digits" switch
  page.tsx         Overview with the slide-up cards
  [slug]/          One static route per example (/01-decimal-to-gole-converter/ …)
components/
  DemoShell.tsx    Page header, switch and attribution footer
  Sidebar.tsx      Left menu with filter
  gole-pua.css     PUA font registered as "GolePUA" (examples 18 and 19)
lib/
  pages.ts         The list of examples (single source of truth for menu, cards and routes)
  demo.ts          savings() / savingsText() helpers
shared/
  gole.py          Gole conversion in Python (to_gole, gole_pairs, gole_count, to_gole_pua, from_gole, …)
  fonts.py         Finds the GoleStandard TTFs for the Python examples
tests/
  gole_vectors.json   Official Gole test vectors (from gole-number-system/gole-flutter)
  test_gole_core.ts   npx tsx tests/test_gole_core.ts  (gole-core, the code the site runs)
  test_gole_py.py     python3 tests/test_gole_py.py
NN-use-case/
  README.md      Problem, how Gole helps (with digit → symbol counts), run instructions, code, notes
  Demo.tsx       The React demo for this use case (Demo.module.css for its styles)
  *.py / *.c     Extra code where relevant
```

Run all checks with `npm test` (same as `sh tests/run_all.sh`). It runs `gole-core` and `gole.py` against the official vectors, the Python doctests, the Django filter check (needs `pip install markupsafe`), the storage round‑trip and the C self‑test. `npm run build` also type-checks every demo.

## Use in production

This site already uses eSetu's official packages. For your own apps:

- Fonts: [`@esetu-solutions/gole-number-system-fonts`](https://github.com/esetu-solutions/gole-number-system-fonts)
- JavaScript / TypeScript and frameworks: [`gole-number-system/gole-js`](https://github.com/gole-number-system/gole-js)
- Dart / Flutter: [`gole-number-system/gole-flutter`](https://github.com/gole-number-system/gole-flutter)

## Learn more

- What is Gole: https://www.esetu.in/gole-number-system/what-is-gole-number-system
- Knowledge base: https://www.esetu.in/gole-knowledge-base
- Online converter: https://www.esetu.in/experience-in-gole/decimal-to-gole-conversion
- Research paper: Ravi Revelly, *Rise of the Gole Number System*, Indian Journal of Advanced Mathematics 5(1), 43–46, 2025. doi:[10.54105/ijam.A1194.05010425](https://doi.org/10.54105/ijam.A1194.05010425)
- Patent application: India 202441034973

## Licence

- **Example code** in this repository (TypeScript, JS, CSS, Python, C) is under the [MIT licence](LICENSE).
- The **GoleStandard font**, the Gole symbol artwork (including the glyph bitmaps in `13-iot-and-embedded-displays/gole_glyphs_16.h` and the sample images and PDFs), the Gole Number System itself and the related patent rights are licensed by eSetu Solutions Pvt Ltd under the [Gole Number System Community Licence v1.0](https://www.esetu.in/gole-number-system/licence). It is free to use with attribution, and conditions apply. For a commercial licence, contact [legal@esetu.in](mailto:legal@esetu.in).

When you show Gole numbers, credit them as: **Gole Number System™ by eSetu Solutions Pvt. Ltd. – https://www.esetu.in**
