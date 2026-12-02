"use client";

import { useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole } from "@gole-number-system/react-gole";
import { savings } from "@/lib/demo";

type Row = { id: string; name: string; city: string; pin: string; orders: number; revenue: number; phone: string; since: string };
type Key = keyof Row;

// Deterministic pseudo-random data
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const NAMES = ["Asha Rao", "Vikram Shah", "Meera Iyer", "Arjun Nair", "Fatima Khan", "Rohan Das", "Kavya Reddy", "Imran Ali", "Neha Gupta", "Suresh Kumar", "Divya Menon", "Karan Mehta", "Lakshmi Pillai", "Anil Joshi", "Priya Sen", "Rahul Verma"];
const CITIES = [["Hyderabad", "500081"], ["Pune", "411045"], ["Chennai", "600042"], ["Bengaluru", "560103"], ["Mumbai", "400076"], ["Kolkata", "700091"], ["Delhi", "110017"]];
const ROWS: Row[] = NAMES.map((n, i) => {
  const [c, p] = CITIES[Math.floor(rnd() * CITIES.length)];
  return {
    id: String(100230 + i * 37), name: n, city: c, pin: p, orders: Math.floor(rnd() * 480) + 3, revenue: Math.round(rnd() * 9e7) / 100,
    phone: "9" + String(Math.floor(rnd() * 1e9)).padStart(9, "0"), since: String(2015 + Math.floor(rnd() * 12)),
  };
});

const COLS: [Key, string, boolean][] = [
  ["id", "ID", false], ["name", "Customer", false], ["city", "City", false], ["pin", "PIN", true],
  ["orders", "Orders", true], ["revenue", "Revenue ₹", true], ["phone", "Phone", true], ["since", "Since", true],
];

const SPREADSHEET_365 = `=LET(d, IF(ISTEXT(B2), B2, TEXT(B2, "0")), p, IF(ISODD(LEN(d)), "0" & d, d),
     CONCAT(UNICHAR(58433 + MID(p, SEQUENCE(LEN(p) / 2, , 1, 2), 2))))`;
const SPREADSHEET_2019 = `=CONCAT(UNICHAR(58433+MID(IF(ISODD(LEN(B2&"")),"0"&B2,B2&""),ROW(INDIRECT("1:"&ROUNDUP(LEN(B2&"")/2,0)))*2-1,2)))`;

export default function Demo() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ key: Key; dir: number }>({ key: "revenue", dir: -1 });
  const { key, dir } = sort;

  const query = q.trim().toLowerCase();
  const list = ROWS.filter((r) => !query || Object.values(r).some((v) => String(v).toLowerCase().includes(query)))
    .sort((a, b) => {
      const x = a[key], y = b[key];
      return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))) * dir;
    });
  let d = 0, sy = 0;
  list.forEach((r) => [r.id, r.pin, r.orders, r.revenue.toFixed(2), r.phone, r.since].forEach((v) => {
    const x = savings(String(v)); d += x.digits; sy += x.symbols;
  }));
  const tot = list.reduce((a, r) => a + r.revenue, 0), ord = list.reduce((a, r) => a + r.orders, 0);
  const sortBy = (k: Key) => setSort((p) => ({ key: k, dir: p.key === k ? -p.dir : 1 }));

  return (
    <DemoShell title="11 · Data tables and spreadsheets" readme={repoFile("11-tables-and-spreadsheets/README.md")}
      subtitle="Sort, filter and total a numeric table rendered in Gole; sorting uses the real values.">
      <section className="card">
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <input id="q" type="text" placeholder="Filter (name, city or any number)" aria-label="Filter" value={q}
            onChange={(e) => setQ(e.target.value)} style={{ flex: 1, minWidth: 220 }} />
          <span className="small muted">Sorted by {key} {dir > 0 ? "↑" : "↓"}</span>
        </div>
        <div className={s.wrap} style={{ marginTop: 12 }}>
          <table className={s.table}>
            <thead>
              <tr>
                {COLS.map(([k, label, num]) => (
                  <th key={k} className={num ? `num ${s.sortable}` : s.sortable} onClick={() => sortBy(k)}>{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map((r) => (
                <tr key={r.id}>
                  <td><Gole value={r.id} /></td>
                  <td>{r.name}</td>
                  <td>{r.city}</td>
                  <td className="num"><Gole value={r.pin} /></td>
                  <td className="num"><Gole value={r.orders} /></td>
                  <td className="num"><Gole value={r.revenue.toFixed(2)} /></td>
                  <td className="num"><Gole value={r.phone} /></td>
                  <td className="num"><Gole value={r.since} /></td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan={4}>Total (<Gole value={list.length} /> rows)</th>
                <th className="num"><Gole value={ord} /></th>
                <th className="num"><Gole value={tot.toFixed(2)} /></th>
                <th></th><th></th>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="small saving">
          Numeric cells: {d} digits → {sy} Gole symbols ({Math.round((1 - sy / d) * 100)}% fewer). Filter matches the decimal values.
        </p>
      </section>
      <section className="card small">
        <h2>Spreadsheets (Excel 365 / Google Sheets)</h2>
        <p>Run <code>python3 build_xlsx.py</code> in this folder to create <code>gole_table.xlsx</code>. It keeps the real numbers in one column and adds Gole columns built by formulas (PUA build, whole numbers). Excel 365 / Google Sheets:</p>
        <pre><code>{SPREADSHEET_365}</code></pre>
        <p>Excel 2019 / LibreOffice (array formula): <code>{SPREADSHEET_2019}</code></p>
        <p>Install <code>GoleStandard_PUA.ttf</code> and format the Gole column with the <b>GoleStandard</b> font.</p>
      </section>
    </DemoShell>
  );
}
