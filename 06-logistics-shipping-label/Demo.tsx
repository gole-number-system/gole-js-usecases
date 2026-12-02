"use client";

import { useEffect, useRef, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { savingsText } from "@/lib/demo";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole } from "@gole-number-system/react-gole";

const EVENTS = [
  ["27/11/2026 08:14", "Pune 411045", "Picked up", "40211987345"],
  ["27/11/2026 19:42", "Pune sort hub", "Bagged, bag 7731", "40211990012"],
  ["28/11/2026 06:05", "Hyderabad hub", "Arrived", "50008100417"],
  ["28/11/2026 10:31", "Hyderabad 500081", "Out for delivery", "50008100988"],
];
const FIELDS: [string, string][] = [["Tracking (19 digits)", "1863486135148634156"], ["AWB (11 digits)", "40211987345"], ["PIN code", "500081"], ["Container no. digits", "3054127"], ["Date", "27/11/2026"]];

export default function Demo() {
  const [trkIn, setTrk] = useState("1863486135148634156");
  const [pinIn, setPin] = useState("500081");
  const [wtIn, setWt] = useState("2.5");
  const [pcs, setPcs] = useState("1 of 3");
  const trk = trkIn.trim(), pin = pinIn.trim(), wt = wtIn.trim();

  // Measure real rendered widths once the font has loaded (hidden probes, removed after measuring).
  const probes = useRef<(HTMLSpanElement | null)[]>([]);
  const [saved, setSaved] = useState<number[] | null>(null);
  useEffect(() => {
    let cancelled = false, timer: ReturnType<typeof setTimeout> | undefined;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      timer = setTimeout(() => {
        const width = (i: number) => probes.current[i]?.getBoundingClientRect().width ?? 0;
        setSaved(FIELDS.map((_, i) => Math.round((1 - width(2 * i + 1) / width(2 * i)) * 100)));
      }, 300);
    });
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  return (
    <DemoShell title="06 · Logistics: shipping labels and tracking" readme={repoFile("06-logistics-shipping-label/README.md")}
      subtitle="A 19-digit tracking number becomes 10 symbols, so it prints larger on the same label.">
      <section className="grid">
        <div className="card">
          <h2>Label in Gole</h2>
          <div className={s.label}>
            <div className={s.row}><b style={{ fontSize: 22 }}>EXPRESS</b><span style={{ fontSize: 18 }}><Gole value="27/11/2026" /></span></div><hr />
            <div className={s.k}>To</div>
            <div style={{ fontSize: 17 }}>Asha Rao<br /><Gole value="42" /> Lake View Road, Flat <Gole value="304" /><br />Hyderabad <Gole value={pin} /></div>
            <div className={s.k} style={{ marginTop: 8 }}>From</div>
            <div className="small">eSetu Solutions, Plot <Gole value="17" />, Pune <Gole value="411045" /></div><hr />
            <div className={s.k}>Tracking number</div><div className={s.track}><Gole value={trk} /></div>
            <div className={s.barcode} aria-hidden="true"></div>
            <div className="small muted" style={{ textAlign: "center" }}>{trk}</div><hr />
            <div className={s.row}>
              <div><div className={s.k}>Weight</div><div style={{ fontSize: 20 }}><Gole value={wt} /> kg</div></div>
              <div><div className={s.k}>Parcel</div><div style={{ fontSize: 20 }}><Gole value={pcs} /></div></div>
              <div><div className={s.k}>Route</div><div style={{ fontSize: 20 }}>HYD-<Gole value="07" /></div></div>
            </div>
          </div>
        </div>
        <div className="card">
          <h2>Edit the shipment</h2>
          <p><label htmlFor="trk" className="small muted">Tracking number</label><br /><input id="trk" type="text" value={trkIn} onChange={(e) => setTrk(e.target.value)} style={{ width: "100%" }} /></p>
          <p><label htmlFor="pin" className="small muted">PIN code</label><br /><input id="pin" type="text" value={pinIn} onChange={(e) => setPin(e.target.value)} style={{ width: "100%" }} /></p>
          <p><label htmlFor="wt" className="small muted">Weight (kg)</label><br /><input id="wt" type="text" value={wtIn} onChange={(e) => setWt(e.target.value)} style={{ width: "100%" }} /></p>
          <p><label htmlFor="pcs" className="small muted">Parcel / of</label><br /><input id="pcs" type="text" value={pcs} onChange={(e) => setPcs(e.target.value)} style={{ width: "100%" }} /></p>
          <p className="saving small">Tracking number: {savingsText(trk)}</p>
        </div>
      </section>

      <section className="card">
        <h2>Tracking events</h2>
        <table className={s.compare}>
          <thead><tr><th>Date / time</th><th>Hub</th><th>Event</th><th>Scan ID</th></tr></thead>
          <tbody>
            {EVENTS.map((e) => (
              <tr key={e[3]}>{e.map((c, i) => <td key={i}><Gole value={c} /></td>)}</tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Width at the same font size</h2>
        <table className={s.compare}>
          <thead><tr><th>Field</th><th>Decimal</th><th>Gole</th><th className="num">Width saved</th></tr></thead>
          <tbody>
            {saved
              ? FIELDS.map(([f, v], i) => (
                  <tr key={f}>
                    <td className="small">{f}</td><td><span>{v}</span></td><td><Gole value={v} /></td>
                    <td className="num saving">{saved[i]}%</td>
                  </tr>
                ))
              : null}
          </tbody>
        </table>
        {saved ? null : (
          <div aria-hidden="true">
            {FIELDS.map(([f, v], i) => (
              <span key={f}>
                <span ref={(el) => { probes.current[2 * i] = el; }} className={s.probe}><span style={{ fontFamily: "system-ui" }}>{v}</span></span>
                <span ref={(el) => { probes.current[2 * i + 1] = el; }} className={s.probe}><Gole value={v} /></span>
              </span>
            ))}
          </div>
        )}
      </section>
    </DemoShell>
  );
}
