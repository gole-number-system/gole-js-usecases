"use client";

import { useEffect, useState } from "react";
import DemoShell from "@/components/DemoShell";
import GoleValue from "@/components/GoleValue";

import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { type GoleOptions } from "@gole-number-system/gole-core";
import { Gole } from "@gole-number-system/react-gole";
import { savings, savingsText } from "@/lib/demo";

const pad = (n: number) => String(n).padStart(2, "0");
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Common date formats for a given moment. */
function formats(now: Date): [string, string][] {
  const y = now.getFullYear(), mo = pad(now.getMonth() + 1), d = pad(now.getDate()), t = now.getTime();
  const jan1 = new Date(y, 0, 1);
  return [
    ["DD/MM/YYYY", `${d}/${mo}/${y}`], ["MM-DD-YYYY", `${mo}-${d}-${y}`],
    ["DD.MM.YY", `${d}.${mo}.${String(y).slice(2)}`],
    ["YYYYMMDD (compact key)", `${y}${mo}${d}`],
    ["Day of year", String(Math.floor((t - new Date(y, 0, 0).getTime()) / 864e5))],
    ["Unix timestamp (s)", String(Math.floor(t / 1000))],
    ["Unix timestamp (ms)", String(t)],
    ["Week + year", `Week ${Math.ceil(((t - jan1.getTime()) / 864e5 + jan1.getDay() + 1) / 7)}, ${y}`],
  ];
}

export default function Demo() {
  // The current date is only known in the browser: set after mount so prerender and hydration match.
  const [now, setNow] = useState<Date | null>(null);
  const [view, setView] = useState<{ y: number; m: number } | null>(null);
  useEffect(() => {
    const d = new Date();
    setNow(d);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  }, []);

  const dmy = now ? `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}` : null;
  const iso = now
    ? `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
    : null;
  const shift = (delta: number) =>
    setView((v) => {
      if (!v) return v;
      const d = new Date(v.y, v.m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  return (
    <DemoShell title="03 · Dates and calendars" readme={repoFile("03-dates-and-calendars/README.md")}
      subtitle="Day, month, century and year are each a single Gole symbol.">
      <section className="grid">
        <div className="card"><h2>Today (DD/MM/YYYY)</h2><div className="huge">{dmy ? <Gole value={dmy} /> : null}</div><p className="small saving">{dmy ? savingsText(dmy) : null}</p></div>
        <div className="card"><h2>ISO 8601 timestamp</h2><div className="big">{iso ? <Gole value={iso} /> : null}</div><p className="small saving">{iso ? savingsText(iso) : null}</p></div>
      </section>

      <section className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => shift(-1)}>◀</button>
          <h2 style={{ margin: 0, fontSize: 22 }}>
            {view ? <>{new Date(view.y, view.m, 1).toLocaleString("en-IN", { month: "long" })} <Gole value={view.y} /></> : null}
          </h2>
          <button onClick={() => shift(1)}>▶</button>
        </div>
        <div className={s.cal} style={{ marginTop: 14 }}>
          {view && now ? (
            <>
              {DOW.map((d) => <div key={d} className={s.dow}>{d}</div>)}
              {Array.from({ length: new Date(view.y, view.m, 1).getDay() }, (_, i) => <div key={"b" + i} className={s.blank}></div>)}
              {Array.from({ length: new Date(view.y, view.m + 1, 0).getDate() }, (_, i) => {
                const d = i + 1;
                const isToday = d === now.getDate() && view.m === now.getMonth() && view.y === now.getFullYear();
                return <div key={d} className={isToday ? s.today : ""}><Gole value={d} /></div>;
              })}
            </>
          ) : null}
        </div>
      </section>

      <section className="card">
        <h2>Formats</h2>
        <table>
          <thead><tr><th>Format</th><th>Decimal</th><th>Gole</th><th className="num">Digits → symbols</th></tr></thead>
          <tbody>
            {now
              ? formats(now).map(([f, v]) => {
                  // Dotted dates are not decimals: decimalSeparator:false pads each part separately.
                  const o: GoleOptions = f.startsWith("DD.MM") ? { decimalSeparator: false } : {};
                  const sv = savings(v, o);
                  return (
                    <tr key={f}>
                      <td>{f}</td><td><code>{v}</code></td>
                      <td style={{ fontSize: 22 }}><GoleValue value={v} {...o} /></td>
                      <td className="num small">{sv.digits} → {sv.symbols}</td>
                    </tr>
                  );
                })
              : null}
          </tbody>
        </table>
      </section>
    </DemoShell>
  );
}
