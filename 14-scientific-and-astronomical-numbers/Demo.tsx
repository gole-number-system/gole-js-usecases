"use client";

import { useMemo, useState } from "react";
import DemoShell from "@/components/DemoShell";

import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole } from "@gole-number-system/react-gole";
import { savings, savingsText } from "@/lib/demo";

const CONSTS: [string, string][] = [
  ["Earth–Moon distance (m)", "384400000"], ["Astronomical unit (m, exact)", "149597870700"], ["Speed of light (m/s, exact)", "299792458"],
  ["Light-year (m, exact)", "9460730472580800"], ["Avogadro constant (exact, ×1 mol⁻¹)", "602214076000000000000000"],
  ["Earth mass (kg, approx.)", "5972200000000000000000000"], ["Seconds in a year (365.25 d)", "31557600"],
  ["Planck constant (J·s)", "0.000000000000000000000000000000000662607015"], ["Pi (30 dp)", "3.141592653589793238462643383279"],
];

const SCI: [string, string][] = [["6.02214076", "23"], ["6.62607015", "−34"], ["1.495978707", "11"], ["9.10938", "−31"], ["2.99792458", "8"]];

type Kind = "fact" | "pow2" | "fib";

function bigValue(kind: Kind, n: number): bigint {
  let v = 1n;
  if (kind === "fact") for (let i = 2n; i <= BigInt(n); i++) v *= i;
  else if (kind === "pow2") v = 2n ** BigInt(n);
  else { let a = 0n, b = 1n; for (let i = 0; i < n; i++) [a, b] = [b, a + b]; v = a; }
  return v;
}

export default function Demo() {
  const [kind, setKind] = useState<Kind>("fact");
  const [nText, setNText] = useState("52");
  const n = Math.max(1, Math.min(2000, +nText || 1));
  const v = useMemo(() => bigValue(kind, n), [kind, n]);
  const str = v.toString();

  return (
    <DemoShell title="14 · Scientific and astronomical numbers" readme={repoFile("14-scientific-and-astronomical-numbers/README.md")}
      subtitle="Physical constants, astronomical distances and huge exact integers: the bigger the number, the bigger the absolute saving.">
      <section className="card">
        <h2>Constants and distances (exact integers)</h2>
        <table className={s.consts}>
          <thead><tr><th>Quantity</th><th>Decimal</th><th>Gole</th><th className="num">Digits → symbols</th></tr></thead>
          <tbody>
            {CONSTS.map(([k, val]) => {
              const sv = savings(val);
              return (
                <tr key={k}>
                  <td className="small">{k}</td>
                  <td className="small" style={{ fontFamily: "ui-monospace,monospace", wordBreak: "break-all" }}>{val}</td>
                  <td style={{ wordBreak: "break-all" }}><Gole value={val} /></td>
                  <td className="num small">{sv.digits} → {sv.symbols}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
      <section className="card">
        <h2>Scientific notation</h2>
        <p className="small muted">Mantissa and exponent are converted separately; × 10 and the superscript position stay in the page font.</p>
        <table>
          <tbody>
            {SCI.map(([m, e]) => (
              <tr key={m}>
                <td style={{ fontSize: 28 }}><Gole value={m} /> × 10<sup style={{ fontSize: 18 }}><Gole value={e} /></sup></td>
                <td className="small muted">{m} × 10^{e}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="card">
        <h2>Huge exact integers (BigInt)</h2>
        <p>
          <select value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
            <option value="fact">n!</option><option value="pow2">2ⁿ</option><option value="fib">Fibonacci(n)</option>
          </select>{" "}
          n = <input type="number" value={nText} min={1} max={2000} onChange={(e) => setNText(e.target.value)} style={{ width: 90 }} />{" "}
          <span className="saving">{savingsText(str)}</span>
        </p>
        <div className="grid">
          <div><div className="small muted">Decimal</div><div className={s.bigout} style={{ fontFamily: "ui-monospace,monospace", fontSize: 16 }}>{str}</div></div>
          <div><div className="small muted">Gole</div><div className={s.bigout}><Gole value={v} /></div></div>
        </div>
      </section>
    </DemoShell>
  );
}
