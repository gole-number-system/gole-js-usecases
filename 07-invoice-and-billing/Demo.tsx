"use client";

import { useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole, GoleText } from "@gole-number-system/react-gole";
import { savings } from "@/lib/demo";

type Item = [name: string, hsn: string, qty: number, rate: number];

const ITEMS: Item[] = [
  ["Gole wall clock", "91052100", 2, 1499],
  ["Thermal label roll 100×150", "48211020", 12, 349.5],
  ["USB barcode scanner", "84719000", 1, 2875],
  ["Courier charges", "996812", 1, 120],
];

const CURRENCIES: [string, string][] = [
  ["INR|en-IN", "INR (₹)"],
  ["USD|en-US", "USD ($)"],
  ["EUR|de-DE", "EUR (€)"],
];

type Money = { text: string; label: string; dec: string };

/** Format with Intl (no thousands separators: every Gole symbol already groups two digits), then convert digits. */
function money(v: number, currency: string, locale: string): Money {
  const f = new Intl.NumberFormat(locale, { style: "currency", currency, useGrouping: false, minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const text = f.format(v);
  const dec = locale === "de-DE" ? "," : ".";
  return { text, label: new Intl.NumberFormat(locale, { style: "currency", currency }).format(v), dec };
}

function M({ m }: { m: Money }) {
  return <GoleText decimalSeparator={m.dec}>{m.text}</GoleText>;
}

/** Item names: every run of digits converted separately. */
function Name({ n }: { n: string }) {
  return <GoleText decimalSeparator={false}>{n}</GoleText>;
}

export default function Demo() {
  const [cur, setCur] = useState("INR|en-IN");
  const [currency, locale] = cur.split("|");

  let sub = 0, digits = 0, symbols = 0;
  const count = (m: Money) => {
    const sv = savings(m.text, { decimalSeparator: m.dec });
    digits += sv.digits;
    symbols += sv.symbols;
  };
  const lines = ITEMS.map(([name, hsn, q, r]) => {
    const amt = q * r;
    sub += amt;
    const mr = money(r, currency, locale), ma = money(amt, currency, locale);
    count(mr);
    count(ma);
    return { name, hsn, q, mr, ma };
  });
  const gst = Math.round(sub * 0.18 * 100) / 100, total = sub + gst;
  const ms = money(sub, currency, locale), mg = money(gst, currency, locale), mt = money(total, currency, locale);
  [ms, mg, mt].forEach(count);
  const sv = `Money columns: ${digits} decimal digits → ${symbols} Gole symbols (${Math.round((1 - symbols / digits) * 100)}% fewer).`;

  return (
    <DemoShell title="07 · Invoices and shopping bills" readme={repoFile("07-invoice-and-billing/README.md")}
      subtitle="Prices, quantities, GSTIN-style IDs and totals in Gole; currency symbols stay in the page font.">
      <section className="card">
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div><h2 style={{ fontSize: 22, margin: 0 }}>Tax invoice</h2><div className="small muted">eSetu Solutions Pvt Ltd, Hyderabad</div></div>
          <div style={{ textAlign: "right" }}>
            <div>Invoice no. <Gole value="INV/2026-27/004521" /></div>
            <div>Date <Gole value="30/11/2026" /></div>
            <div className="small">Currency{" "}
              <select id="cur" value={cur} onChange={(e) => setCur(e.target.value)}>
                {CURRENCIES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
              </select>
            </div>
          </div>
        </div>
        <table className={s.inv} style={{ marginTop: 14 }}>
          <thead><tr><th>#</th><th>Item</th><th>HSN</th><th className="num">Qty</th><th className="num">Rate</th><th className="num">Amount</th></tr></thead>
          <tbody>
            {lines.map((l, i) => (
              <tr key={i}>
                <td><Gole value={i + 1} /></td>
                <td><Name n={l.name} /></td>
                <td><Gole value={l.hsn} /></td>
                <td className="num"><Gole value={l.q} /></td>
                <td className="num" title={l.mr.label}><M m={l.mr} /></td>
                <td className="num" title={l.ma.label}><M m={l.ma} /></td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><td colSpan={5} className="num">Subtotal</td><td className="num"><M m={ms} /></td></tr>
            <tr><td colSpan={5} className="num">GST <Gole value="18" />%</td><td className="num"><M m={mg} /></td></tr>
            <tr><td colSpan={5} className="num"><b>Total</b></td><td className="num" style={{ fontSize: 26 }}><b><M m={mt} /></b></td></tr>
          </tfoot>
        </table>
        <p className="small saving">{sv}</p>
      </section>

      <section className="card">
        <h2>Thermal shopping bill (58 mm)</h2>
        <div className={s.receipt}>
          <div style={{ textAlign: "center" }}>
            <b>eSetu Store</b><br />
            <span className="small"><Gole value="30/11/2026 18:42" /></span><br />
            <span className="small">Bill <Gole value="505-2347" /></span>
          </div>
          <hr />
          <table>
            <tbody>
              {ITEMS.map(([n, , q, r], i) => (
                <tr key={i}>
                  <td><Name n={n} /><br /><span className="small muted"><Gole value={q} /> × <M m={money(r, currency, locale)} /></span></td>
                  <td className="num"><M m={money(q * r, currency, locale)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <hr />
          <table>
            <tbody>
              <tr><td><b>TOTAL</b></td><td className="num"><b><M m={mt} /></b></td></tr>
              <tr><td>Items</td><td className="num"><Gole value={ITEMS.reduce((a, i) => a + i[2], 0)} /></td></tr>
            </tbody>
          </table>
          <div style={{ textAlign: "center" }} className="small">Thank you! GSTIN <GoleText decimalSeparator={false}>36AAACE1234F1Z5</GoleText></div>
        </div>
      </section>
    </DemoShell>
  );
}
