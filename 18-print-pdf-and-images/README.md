# 18 · Print, PDF, canvas and images

Many Gole use cases end up on paper or as images: shipping labels, invoices, certificates, reports, social cards. The key decision is **which font build** the renderer can handle.

## Choosing the build

| Output | Build | Reason |
| --- | --- | --- |
| HTML/CSS, browser print to PDF, headless Chrome `page.pdf()`, WeasyPrint | **Ligature** | Ligatures applied; text in the PDF is still digits (copy/search) |
| HTML canvas with letter‑spacing, ReportLab, Pillow, matplotlib, many PDF libraries | **PUA** | Characters placed individually; no ligature shaping |
| Spreadsheets | **PUA** | See example 11 |
| Embedded displays | PUA TTF → bitmaps | See example 13 |

The two builds share the family name `GoleStandard`, so **load only one per page** — or, as `Demo.tsx` does, register the PUA file under a different family name (`GolePUA`) with your own `@font-face`. This site does that in `components/gole-pua.css`, pointing at the file from the npm font package.

## Files

| File | Output |
| --- | --- |
| `Demo.tsx` | Run from the repo root with `npm install && npm run dev`, open http://localhost:3000/18-print-pdf-and-images/ (or `npm run build`, output in `out/`). Build‑selection table; canvas rendering with the PUA build + *Download PNG*; a printable certificate (Ligature build) with a print stylesheet — use *Print → Save as PDF* |
| `make_pdf_reportlab.py` | `delivery_note_gole.pdf` — A5 delivery note: Gole digits in `GoleStandard_PUA`, words in Helvetica |
| `make_png_pillow.py` | PNG badge for any value: `python3 make_png_pillow.py "₹12020.66" total.png` |
| `delivery_note_gole.pdf`, `gole_badge.png` | Sample outputs |

The Python scripts find the font via `$GOLE_FONT_DIR`, `shared/fonts/`, the npm package in `node_modules/` (after `npm install`), or download it once from jsDelivr into `~/.cache/gole-fonts` (`shared/fonts.py`).

## Core pattern: split the text into runs

```python
from gole import gole_segments
for seg in gole_segments("Rs 1234.50", build="pua"):
    if seg.type == "number":
        draw(seg.integer, GOLE_FONT); draw(seg.separator, TEXT_FONT); draw(seg.fraction, GOLE_FONT)
    else:
        draw(seg.text, TEXT_FONT)
```

```js
// Canvas: wait for the font, then draw run by run
await document.fonts.load('64px "GolePUA"');
for (const s of Gole.goleSegments(value, { build: "pua" })) { /* fillText per run, advancing x */ }
```

Headless Chrome (Ligature build):

```js
const page = await browser.newPage();
// after `npm run dev` (or serve the exported out/ folder statically)
await page.goto("http://localhost:3000/18-print-pdf-and-images/");
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: "certificate.pdf", format: "A4" });
```

## Checklist after exporting

- `123` must show as **two** glyphs (`[01][23]`) — if you see three, padding was skipped.
- Boxes (□) mean the PUA characters were drawn without the PUA font.
- Plain digits mean the Ligature text was drawn without ligature support → switch to PUA.
- Embed the font (ReportLab and Chrome embed subsets automatically).
- Add the attribution line: *Gole Number System™ by eSetu Solutions Pvt. Ltd. – https://www.esetu.in*.
