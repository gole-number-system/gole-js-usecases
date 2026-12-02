"use client";

import { useState } from "react";
import DemoShell from "@/components/DemoShell";
import { savingsText } from "@/lib/demo";
import { repoFile } from "@/lib/pages";
import { GOLE_PUA_BASE, GOLE_PUA_END, fromGole, goleLabel, golePairs, goleSegments, parseDecimal, toGole, toGolePUA } from "@gole-number-system/gole-core";
import { Gole, GoleSymbol } from "@gole-number-system/react-gole";

const TRIES = ["7", "123", "2026", "1,00,000", "12.5", "-0.375", "384400000", "20/11/2026 9:05"];
const DIGITS = [...Array(10).keys()];

/** Code points of the PUA characters in the PUA build. */
function puaCodes(v: string): string {
  return [...toGolePUA(v)]
    .map((c) => c.codePointAt(0)!)
    .filter((cp) => cp >= GOLE_PUA_BASE && cp <= GOLE_PUA_END)
    .map((cp) => "U+" + cp.toString(16).toUpperCase())
    .join(" ") || "—";
}

/** fromGole() returns a JS number (exact up to 2^53). For long IDs, keep strings: strip the padding zero instead. */
function backToDecimal(v: string): string {
  const p = parseDecimal(toGole(v));
  if (!p) return "(mixed text: use goleLabel()) " + goleLabel(v);
  const n = fromGole(toGole(v));
  if (goleSegments(v).length && Number.isSafeInteger(Math.trunc(n))) return String(n);
  return p.sign + p.integer.replace(/^0+(?=\d)/, "") + (p.fraction ? "." + p.fraction : "") + "  (exact string, beyond 2^53)";
}

export default function Demo() {
  const [v, setV] = useState("1863486135148634156");
  const pairs = golePairs(v);

  return (
    <DemoShell title="01 · Decimal → Gole converter" readme={repoFile("01-decimal-to-gole-converter/README.md")}
      subtitle="Type any number. See the digit pairs, the Gole symbols and the saving.">
      <section className="card">
        <label htmlFor="n" className="small muted">Decimal number (any length, fractions, signs and mixed text work)</label><br />
        <input id="n" type="text" value={v} onChange={(e) => setV(e.target.value)} style={{ width: "100%", fontSize: 20, marginTop: 6 }} />
        <p className="small muted" style={{ margin: "8px 0 0" }}>
          Try:{" "}
          {TRIES.map((t) => (
            <button key={t} onClick={() => setV(t)} style={{ marginRight: 4 }}>{t}</button>
          ))}
        </p>
      </section>

      <section className="grid">
        <div className="card"><h2>Decimal</h2><div className="big" style={{ wordBreak: "break-all" }}>{goleLabel(v)}</div></div>
        <div className="card"><h2>Gole</h2><div className="big" style={{ wordBreak: "break-all" }}><Gole value={v} /></div></div>
      </section>

      <section className="card">
        <h2>Step by step</h2>
        <ol>
          <li>Padded text (Ligature build): <code>{toGole(v)}</code></li>
          <li>Digit pairs: {pairs.length ? pairs.map((p, i) => <code key={i} style={{ marginRight: 4 }}>[{p}]</code>) : "—"}</li>
          <li>Each pair <em>MN</em> is one symbol: main shape <em>M</em> (tens) + modifier stroke <em>N</em> (units).</li>
          <li>PUA code points (PUA build): <code>{puaCodes(v)}</code></li>
          <li><span className="saving">{savingsText(v)}</span></li>
          <li>Back to decimal (<code>fromGole()</code>): <code>{backToDecimal(v)}</code></li>
        </ol>
      </section>

      <section className="card">
        <h2>All 100 Gole symbols (00–99)</h2>
        <p className="small muted">Rows = main digit (tens), columns = modifier digit (units).</p>
        <table>
          <tbody>
            <tr><th></th>{DIGITS.map((u) => <th key={u} className="num">+{u}</th>)}</tr>
            {DIGITS.map((t) => (
              <tr key={t}>
                <th>{t}x</th>
                {DIGITS.map((u) => {
                  const n = t * 10 + u;
                  return (
                    <td key={u} className="num" title={`${n} = U+${(GOLE_PUA_BASE + n).toString(16).toUpperCase()}`}>
                      <GoleSymbol value={n} style={{ fontSize: 26 }} /><br />
                      <span className="small muted">{String(n).padStart(2, "0")}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </DemoShell>
  );
}
