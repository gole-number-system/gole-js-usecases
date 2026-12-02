"use client";

import { useEffect, useRef, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import "@/components/gole-pua.css";
import { goleLabel, goleSegments } from "@gole-number-system/gole-core";
import { Gole } from "@gole-number-system/react-gole";

/** Wait for the PUA build ("GolePUA", see components/gole-pua.css) before drawing on the canvas. */
let puaFont: Promise<unknown> | null = null;
function loadGolePUA(): Promise<unknown> {
  if (!puaFont) puaFont = document.fonts.load('64px "GolePUA"');
  return puaFont;
}

function draw(cv: HTMLCanvasElement, v: string) {
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height);
  let x = 24; const y = 110;
  ctx.textBaseline = "alphabetic"; ctx.fillStyle = "#111";
  for (const seg of goleSegments(v, { build: "pua" })) {
    const runs: [string, string][] = seg.type === "number"
      ? [[seg.integer, "64px GolePUA"], [seg.separator, "48px system-ui"], [seg.fraction, "64px GolePUA"]]
      : [[seg.text, "48px system-ui"]];
    for (const [t, f] of runs) { if (!t) continue; ctx.font = f; ctx.fillText(t, x, y); x += ctx.measureText(t).width; }
  }
  ctx.font = "18px system-ui"; ctx.fillStyle = "#777"; ctx.fillText(goleLabel(v), 24, 170);
}

export default function Demo() {
  const [v, setV] = useState("Tracking 1863486135148634156");
  const [fontReady, setFontReady] = useState(false);
  const cv = useRef<HTMLCanvasElement>(null);

  // Draw only after the font is ready, as the original does; then redraw on every input.
  useEffect(() => {
    let live = true;
    loadGolePUA().catch(() => undefined).then(() => { if (live) setFontReady(true); });
    return () => { live = false; };
  }, []);
  useEffect(() => { if (fontReady && cv.current) draw(cv.current, v); }, [v, fontReady]);

  const download = () => {
    if (!cv.current) return;
    const a = document.createElement("a"); a.download = "gole.png"; a.href = cv.current.toDataURL("image/png"); a.click();
  };

  return (
    <DemoShell title="18 · Print, PDF, canvas and images" readme={repoFile("18-print-pdf-and-images/README.md")}
      subtitle="Which font build to use where, with working examples for canvas (PUA), browser printing (Ligature), PDF and PNG (Python).">
      <section className={`card ${s.noprint}`}>
        <h2>Which build for which output?</h2>
        <table>
          <thead><tr><th>Output</th><th>Build</th><th>Why</th></tr></thead>
          <tbody>
            <tr><td>HTML / CSS, browser print → PDF, headless Chrome <code>page.pdf()</code>, WeasyPrint</td><td>Ligature</td><td>Ligatures are applied; text stays digits (copy/search work)</td></tr>
            <tr><td>HTML canvas with <code>letterSpacing</code>, some PDF toolkits, ReportLab, Pillow, matplotlib</td><td>PUA</td><td>Renderer places characters one by one or ignores ligatures</td></tr>
            <tr><td>Spreadsheets (Excel, Sheets, LibreOffice)</td><td>PUA</td><td>Formula builds <code>UNICHAR(58433 + pair)</code> (example 11)</td></tr>
            <tr><td>Microcontroller displays</td><td>Bitmaps from PUA TTF</td><td>Example 13</td></tr>
          </tbody>
        </table>
      </section>

      <section className={`card ${s.noprint}`}>
        <h2>Canvas (PUA build) → PNG</h2>
        <p>
          <input id="v" type="text" aria-label="Text to draw" value={v} onChange={(e) => setV(e.target.value)} style={{ width: "60%" }} />{" "}
          <button className="primary" onClick={download}>Download PNG</button>
        </p>
        <canvas ref={cv} className={s.canvas} width={900} height={200}></canvas>
      </section>

      <section className="card">
        <h2 className={s.noprint}>Printable certificate (Ligature build) <button onClick={() => window.print()}>Print / Save as PDF</button></h2>
        <div className={s.printable}>
          <div style={{ fontSize: 28, fontWeight: 700 }}>Certificate of shipment</div>
          <p>Consignment <Gole value="1863486135148634156" style={{ fontSize: 26 }} /> was dispatched on <Gole value="30/11/2026" style={{ fontSize: 22 }} /> at <Gole value="14:07" style={{ fontSize: 22 }} />.</p>
          <p>Declared value ₹<Gole value="125000.00" style={{ fontSize: 26 }} /> · Weight <Gole value="12.5" style={{ fontSize: 22 }} /> kg · Packages <Gole value="3" style={{ fontSize: 22 }} /></p>
          <p className="small muted">Gole Number System™ by eSetu Solutions Pvt. Ltd. – https://esetu.in</p>
        </div>
      </section>
    </DemoShell>
  );
}
