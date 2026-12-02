"use client";

import { useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { goleLabel } from "@gole-number-system/gole-core";
import { Gole } from "@gole-number-system/react-gole";
import { savings } from "@/lib/demo";

const IDS: [string, string][] = [
  ["Mobile (India)", "+91 98480 22338"], ["Mobile, no spaces", "9848022338"], ["Landline", "040-2345 6789"],
  ["12-digit national ID (sample)", "2345 6789 0123"], ["PAN-style alphanumeric", "ABCDE1234F"],
  ["Railway PNR", "4521367890"], ["Flight + date", "AI 2803 · 30/11"], ["Vehicle registration", "TS 09 EA 4521"],
  ["IMEI", "490154203237518"], ["ISBN-13", "978-81-7371-146-6"], ["IPv4 address", "192.168.10.254"],
  ["Software version", "v12.4.1023"], ["Order number", "ORD-2026-0045217"], ["Postal PIN", "500081"],
  ["GPS (decimal degrees)", "17.4474, 78.3762"],
];

function luhnOk(d: string): boolean {
  let sum = 0;
  [...d].reverse().forEach((c, i) => { let x = +c; if (i % 2) { x *= 2; if (x > 9) x -= 9; } sum += x; });
  return sum % 10 === 0;
}

export default function Demo() {
  const [otp, setOtp] = useState("482915");
  const [luhn, setLuhn] = useState("490154203237518");
  const padded = otp.padEnd(6, "·");
  const luhnDigits = luhn.replace(/\D/g, "");

  return (
    <DemoShell title="15 · Identifiers: phone numbers, IDs, tickets, IPs, versions" readme={repoFile("15-identifiers-phones-ids-and-codes/README.md")}
      subtitle="Long codes people read aloud, copy or compare. Sample values are fictitious.">
      <section className="card">
        <table className={s.ids}>
          <thead><tr><th>Identifier</th><th>Decimal</th><th>Gole</th><th className="num">Digits → symbols</th></tr></thead>
          <tbody>
            {IDS.map(([k, v]) => {
              const sv = savings(v);
              return (
                <tr key={k}>
                  <td className="small">{k}</td>
                  <td className="small" style={{ fontFamily: "ui-monospace,monospace" }}>{v}</td>
                  <td><Gole value={v} /></td>
                  <td className="num small">{sv.digits} → {sv.symbols}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
      <section className="grid">
        <div className="card"><h2>Contact card</h2>
          <div className={s.cardId}>
            <b style={{ fontSize: 20 }}>Asha Rao</b><div className="muted small">Operations, eSetu</div>
            <div style={{ fontSize: 26, marginTop: 10 }}>📞 <Gole value="+91 98480 22338" /></div>
            <div style={{ fontSize: 20 }}>☎ <Gole value="040-2345 6789" /></div>
            <div className="small muted">Screen readers hear: {goleLabel("+91 98480 22338")}</div>
          </div>
        </div>
        <div className="card"><h2>OTP / PIN entry</h2>
          <p className="small muted">6-digit OTP = 3 symbols. Type digits; the boxes show Gole pairs.</p>
          <input type="text" maxLength={6} inputMode="numeric" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
            style={{ fontSize: 22, width: 140 }} />
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            {[0, 2, 4].map((i) => {
              const p = padded.slice(i, i + 2), full = /\d\d/.test(p);
              return (
                <div key={i} style={{ width: 64, height: 64, border: `2px solid ${full ? "#1c1c1e" : "#ccc"}`, borderRadius: 10, display: "grid", placeItems: "center", fontSize: 34 }}>
                  {full ? <span className="gole">{p}</span> : <span className="muted small">{p}</span>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="card">
        <h2>Check-digit validation still works on the decimal value</h2>
        <p>
          Luhn (cards/IMEI): <input type="text" value={luhn} onChange={(e) => setLuhn(e.target.value)} style={{ width: 220 }} />{" "}
          <span style={{ fontSize: 22 }}>
            <Gole value={luhnDigits} />{" "}
            {luhnDigits && luhnOk(luhnDigits) ? <span className="saving">✓ valid</span> : <span style={{ color: "#c92a2a" }}>✗ invalid</span>}
          </span>
        </p>
      </section>
    </DemoShell>
  );
}
