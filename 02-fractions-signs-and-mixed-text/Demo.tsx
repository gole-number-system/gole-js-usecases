"use client";

import { useState } from "react";
import DemoShell from "@/components/DemoShell";
import GoleValue from "@/components/GoleValue";
import { repoFile } from "@/lib/pages";
import { golePairs, goleSegments, toGole, type GoleOptions } from "@gole-number-system/gole-core";
import { savings } from "@/lib/demo";

const ROWS: [string, GoleOptions][] = [
  ["12.5", {}], ["0.375", {}], [".5", {}], ["144.00", {}], ["-4.5", {}], ["−4.5 °C", {}], ["+7", {}],
  ["12747.2", { decimals: 2 }], ["1.005", { decimals: 2 }], ["999.995", { decimals: 2 }], ["7", { minPairs: 2 }],
  ["1,234,567", {}], ["12,34,567", {}], ["1.25e3", {}], ["1e-7", {}],
  ["20/11/2026", {}], ["9:5", {}], ["192.168.1.1", {}], ["v1.5", {}], ["v1.5", { decimalSeparator: false }],
  ["Room 7B, floor 3", {}], ["Total 1,234.5 kg", {}], ["Total 1,234.5 kg", { grouping: "," }], ["3,5 kg", { decimalSeparator: "," }],
];

export default function Demo() {
  const [t, setT] = useState("Order 4521 shipped on 20/11/2026 at 9:05, weight 12.5 kg, total ₹1,24,999.50");
  const [grouping, setGrouping] = useState(false);
  const [noDec, setNoDec] = useState(false);

  const o: GoleOptions = {};
  if (grouping) o.grouping = ",";
  if (noDec) o.decimalSeparator = false;
  const segs = goleSegments(t, o);

  return (
    <DemoShell title="02 · Fractions, signs and mixed text" readme={repoFile("02-fractions-signs-and-mixed-text/README.md")}
      subtitle="Whole part pads left, fraction pads right, everything that is not a digit stays in the page font.">
      <section className="card">
        <h2>Rule table</h2>
        <table>
          <thead><tr><th>Input</th><th>Options</th><th>Padded text</th><th>Pairs</th><th>Rendered</th><th className="num">Digits → symbols</th></tr></thead>
          <tbody>
            {ROWS.map(([v, opts], i) => {
              const s = savings(v, opts);
              return (
                <tr key={i}>
                  <td><code>{v}</code></td>
                  <td className="small"><code>{JSON.stringify(opts)}</code></td>
                  <td><code>{toGole(v, opts)}</code></td>
                  <td className="small">{golePairs(v, opts).map((p) => "[" + p + "]").join("")}</td>
                  <td style={{ fontSize: 22 }}><GoleValue value={v} {...opts} /></td>
                  <td className="num small">{s.digits} → {s.symbols}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Try mixed text</h2>
        <input type="text" aria-label="Mixed text" value={t} onChange={(e) => setT(e.target.value)} style={{ width: "100%", fontSize: 18 }} />
        <div style={{ marginTop: 12, display: "flex", gap: 16, flexWrap: "wrap" }} className="small">
          <label><input type="checkbox" checked={grouping} onChange={(e) => setGrouping(e.target.checked)} /> Treat <code>,</code> as a thousands separator (<code>grouping: &quot;,&quot;</code>)</label>
          <label><input type="checkbox" checked={noDec} onChange={(e) => setNoDec(e.target.checked)} /> No decimal separator (<code>decimalSeparator: false</code>, e.g. for <code>1.5.2026</code>)</label>
        </div>
        <p className="big" style={{ margin: "16px 0 4px" }}><GoleValue value={t} {...o} /></p>
        <p className="small muted">
          Segments:{" "}
          {segs.map((s, i) => (
            <span key={i}>
              {i ? " " : null}
              {s.type === "number" ? <span className="pill">{s.value}</span> : <code>{s.text}</code>}
            </span>
          ))}
        </p>
      </section>
    </DemoShell>
  );
}
