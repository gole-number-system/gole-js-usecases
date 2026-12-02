"use client";

import { useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole } from "@gole-number-system/react-gole";

/** "₹" stays in the page font; only the digits are Gole. */
function Inr({ v }: { v: number }) {
  return <>₹<Gole value={(Math.round(v * 100) / 100).toFixed(2)} /></>;
}

type Tx = [date: string, narration: string, ref: string, debit: number, credit: number];

const TX: Tx[] = [
  ["01/11/2026", "Salary NOV", "SAL2611", 0, 85000], ["03/11/2026", "Rent", "IMPS 330712", 22000, 0],
  ["07/11/2026", "UPI Ravi Stores", "433512987654", 1250, 0], ["12/11/2026", "SIP Mutual fund", "ACH 88213", 10000, 0],
  ["20/11/2026", "Electricity bill", "BBPS 7741", 2187.25, 0], ["28/11/2026", "Interest", "INT", 0, 0],
];

/** Running-balance statement (opening balance ₹150000; interest credited at 3% p.a. for one month). */
const STATEMENT = (() => {
  let bal = 150000;
  return TX.map(([d, n, r, dr, cr]) => {
    if (n === "Interest") cr = Math.round(bal * 0.03 / 12 * 100) / 100;
    bal += cr - dr;
    return { d, n, r, dr, cr, bal };
  });
})();

type YearRow = { y: number; pp: number; ip: number; out: number };

function emiSchedule(P: number, R: number, Y: number) {
  const r = R / 1200, n = Y * 12;
  const e = r ? (P * r * (1 + r) ** n) / ((1 + r) ** n - 1) : P / n;
  let out = P;
  const rows: YearRow[] = [];
  for (let y = 1; y <= n / 12; y++) {
    let pp = 0, ip = 0;
    for (let m = 0; m < 12; m++) { const i = out * r; ip += i; pp += e - i; out -= e - i; }
    rows.push({ y, pp, ip, out: Math.max(out, 0) });
  }
  return { e, interest: e * n - P, rows };
}

export default function Demo() {
  const [P, setP] = useState("2500000");
  const [R, setR] = useState("8.5");
  const [Y, setY] = useState("20");
  const emi = emiSchedule(+P, +R, +Y);

  return (
    <DemoShell title="08 · Banking and fintech" readme={repoFile("08-banking-and-fintech/README.md")}
      subtitle="Account numbers, balances, UPI references, statements and EMI tables.">
      <section className="grid">
        <div className="card">
          <div className={s.acct}>
            <div className="small" style={{ opacity: 0.7 }}>Savings account</div>
            <div className={s.bal}><Inr v={184562.75} /></div>
            <div className="small" style={{ opacity: 0.7 }}>Account number</div>
            <div className={s.no}><Gole value="50100234567891" /></div>
            <div className="small" style={{ opacity: 0.7, marginTop: 8 }}>IFSC ESTU<Gole value="0001234" /></div>
          </div>
          <p className="small muted">14-digit account number → 7 Gole symbols. Gole is a notation, not masking: apply your usual masking rules for shared screens.</p>
        </div>
        <div className="card">
          <h2>UPI payment receipt</h2>
          <div style={{ fontSize: 40 }}><Inr v={1250} /></div>
          <table>
            <tbody>
              <tr><td className="muted small">UPI transaction ID</td><td style={{ fontSize: 22 }}><Gole value="433512987654" /></td></tr>
              <tr><td className="muted small">Date &amp; time</td><td style={{ fontSize: 22 }}><Gole value="30/11/2026 14:07:33" /></td></tr>
              <tr><td className="muted small">To</td><td>Ravi Stores · <span>+<Gole value="91" /> <Gole value="98480" /> <Gole value="22338" /></span></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <h2>Account statement</h2>
        <table className={s.stmt}>
          <thead><tr><th>Date</th><th>Narration</th><th>Ref no.</th><th className="num">Debit</th><th className="num">Credit</th><th className="num">Balance</th></tr></thead>
          <tbody>
            {STATEMENT.map((t, i) => (
              <tr key={i}>
                <td><Gole value={t.d} /></td>
                <td>{t.n}</td>
                <td><Gole value={t.r} /></td>
                <td className={`num ${s.dr}`}>{t.dr ? <Inr v={t.dr} /> : null}</td>
                <td className={`num ${s.cr}`}>{t.cr ? <Inr v={t.cr} /> : null}</td>
                <td className="num"><Inr v={t.bal} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>EMI calculator</h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <label>Loan ₹ <input id="P" type="number" value={P} onChange={(e) => setP(e.target.value)} style={{ width: 140 }} /></label>
          <label>Rate % p.a. <input id="R" type="number" value={R} step="0.05" onChange={(e) => setR(e.target.value)} style={{ width: 90 }} /></label>
          <label>Years <input id="Y" type="number" value={Y} onChange={(e) => setY(e.target.value)} style={{ width: 80 }} /></label>
        </div>
        <p>
          Monthly EMI: <span style={{ fontSize: 34 }}><Inr v={emi.e} /></span> · Total interest:{" "}
          <span style={{ fontSize: 22 }}><Inr v={emi.interest} /></span>
        </p>
        <table className={s.stmt}>
          <thead><tr><th>Year</th><th className="num">Principal paid</th><th className="num">Interest paid</th><th className="num">Outstanding</th></tr></thead>
          <tbody>
            {emi.rows.map((r) => (
              <tr key={r.y}>
                <td><Gole value={r.y} /></td>
                <td className="num"><Inr v={r.pp} /></td>
                <td className="num"><Inr v={r.ip} /></td>
                <td className="num"><Inr v={r.out} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </DemoShell>
  );
}
