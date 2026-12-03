# CLAUDE.md: guide for AI assistants working in this repo

## What this is
Examples of the **Gole Number System** (eSetu Solutions), a base‑100 numeral system: one symbol per digit pair 00–99,
so an n‑digit number takes ⌈n/2⌉ symbols. There are 26 use‑case folders (`NN-name/`). Each has a detailed `README.md` and a React
demo `Demo.tsx` (+ `Demo.module.css`). Some also have Python, C or framework code. The demos run as one **Next.js 16** site
(App Router, TypeScript, `output: "export"` → static files in `out/`), published to **GitHub Pages** by `.github/workflows/pages.yml`.

## Official packages (use them; don't re-implement)
- `@esetu-solutions/gole-number-system-fonts`: imported in `app/layout.tsx` (`/ligature.css`); PUA build in `components/gole-pua.css`
  as family "GolePUA". The bundler copies the font files into `out/`. No CDN.
- `@gole-number-system/gole-core` (conversion) and `@gole-number-system/react-gole` (`<Gole value>`, `<GoleText>` for mixed text,
  `<GoleSymbol value>`, `<GoleProvider>`). On npm these exist only inside `@gole-number-system/gole-js@1.0.0` (TypeScript source, no
  dist). `tsconfig.json` `paths` maps both names to that source; `next.config.ts` `transpilePackages` compiles it. When the separate
  packages are published: add them to package.json, delete the two `paths` entries and `transpilePackages`.
- `<Gole>` accepts only `decimals`, `minPairs`, `build` (+ `label`). Never spread a `GoleOptions` object onto it: `decimalSeparator` /
  `grouping` would be silently ignored and leak to the DOM. Use `components/GoleValue.tsx` (`<GoleValue value={v} {...opts} />`).
- Demos import `Gole`, `GoleText`, `GoleSymbol` from `@/components/Gole` (thin react-gole wrappers). With the "Show decimal digits"
  switch on they render the plain decimal value (`goleLabel`), not the padded digits. Hand-built Gole output (SVG helpers in
  10/12, the custom elements in 23) must check `useFrame().showDecimal` the same way.
- react-gole's source has no `"use client"`, so use it only from client components (all demos and `app/page.tsx` are client).
- gole-core lacks `savings`; it lives in `lib/demo.ts` with `savingsText`. gole-core's `goleHTML` wraps each number in its own span.

## Layout
- `app/layout.tsx`: root layout; wraps pages in `components/AppFrame.tsx` (sidebar + "Show decimal digits" state, applied as body
  classes `show-decimal` / `menu-open`). `app/globals.css` = shared styles.
- `app/page.tsx` + `app/Cards.tsx`: overview. Slide cards: icon on the front; on hover a brand-purple (`--brand`, #50187b) panel slides up with the title, a Gole sample and its decimal value.
- `app/[slug]/page.tsx`: one static route per example; `app/[slug]/demos.ts` maps slug → `@/<slug>/Demo`.
- `lib/pages.ts`: **single source of truth for the page list** (`PAGES` with title + card sample, `GROUPS`).
- `components/DemoShell.tsx`: header (title + "Show decimal digits" switch only; no links) and footer for every demo.
- `shared/gole.py`: Python conversion (snake_case, same rules). `shared/fonts.py` finds the TTFs (checks `node_modules/` too).
- `tests/`: official vectors (`gole_vectors.json`); `test_gole_core.ts` (via tsx) and `test_gole_py.py`. `npm test` runs everything.
- `23-framework-integrations/snippets/` is reference code for other frameworks; it is excluded from `tsconfig.json`.

## Gole rules (do not break)
1. Whole part: odd digit count → pad one `0` on the **left** (`123` → `0123` = [01][23]).
2. Fraction: odd digit count → pad one `0` on the **right** (`12.5` → `12.50`). Never pad a fraction on the left.
3. Only ASCII digits change. Signs, separators, units, currency and letters stay in the normal font. Apply the Gole font to digits only
   (use react-gole `<Gole>` / `<GoleText>`, or gole-core `goleHTML()`; they wrap digits in `<span class="gole">` with `role="img"` + `aria-label`).
4. Two font builds share the family name `GoleStandard`. **Ligature** (default, text stays digits) and **PUA**
   (one char per pair, U+E441 + n; use it for canvas, spreadsheets, ReportLab, Pillow, matplotlib). Load only one per page,
   or register PUA under another family name as examples 18/19 do.
5. Pass long numbers (IDs, tracking numbers) as **strings or BigInt**, never JS numbers above 2^53.
6. Dotted values that aren't decimals (dates `1.5.2026`, cricket overs `31.2`, versions) need `{ decimalSeparator: false }`.

## Adding or changing an example
- Copy an existing folder. `Demo.tsx` is a `"use client"` component wrapped in
  `<DemoShell title="NN · Title" subtitle="…">`. Page styles go in `Demo.module.css`.
- Render numbers with react-gole `<Gole value>` (mixed text with options: `<GoleText decimalSeparator={false}>…</GoleText>`), not `innerHTML`. Time, `Math.random`, `crypto`, `window` → set in `useEffect`, so the static
  prerender and hydration match. Timers/listeners need cleanup. Round SVG coordinates from `Math.sin`/`cos` (Node and browsers
  differ in the last digit → hydration mismatch).
- Register the page in `lib/pages.ts` (`PAGES` + a group in `GROUPS`), in `app/[slug]/demos.ts`, in `ICONS` in `components/icons.ts`,
  and in the table in the root `README.md`.
- Each README follows this pattern: what the use case is → table of examples with digit → symbol counts → how to run the demo → code → notes.
- Verify any digit/symbol count you write, e.g. `python3 -c 'import sys;sys.path.insert(0,"shared");import gole;print(gole.gole_count("…"))'`
  (same rules as gole-core; both pass the official vectors).
- Be honest about limits. Gole is a notation, not encryption or compression. PUA text in UTF‑8 is *larger* than digits
  (see example 20). Label simulated data as simulated.

## Testing
- `npm test` (= `sh tests/run_all.sh`): gole-core and gole.py vs the official vectors, doctests, the Django filter
  (needs `pip install markupsafe`), storage round‑trip, and the C self‑test.
- `npm run build`: type-checks and exports all 27 pages to `out/`. `npm run dev` → http://localhost:3000.
  `BASE_PATH=/gole-js-usecases npm run build` reproduces the GitHub Pages build (all links/assets under that prefix).
- Check pages in `npm run dev` too: React's unknown-prop and hydration warnings only appear in development.

## Licence and attribution
Example code is MIT. The GoleStandard font, the glyph artwork (including `13-…/gole_glyphs_16.h` and the sample PNG/PDF files) and
the Gole Number System itself are under the Gole Number System Community Licence v1.0
(https://www.esetu.in/gole-number-system/licence). Every page and output keeps the credit line:
"Gole Number System™ by eSetu Solutions Pvt. Ltd. – https://www.esetu.in".

## Status
Not a git repository (the .git folder was deleted on 2 Dec 2026). Intended remote: github.com/gole-number-system/gole-js-usecases.
**Do not push until the user says so.** Commit author: Dhanunjaya Suppa <suppa.dhanunjaya@esetu.in>, no Claude co-author line.
