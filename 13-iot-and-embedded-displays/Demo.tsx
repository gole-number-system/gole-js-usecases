"use client";

import { useEffect, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { savingsText } from "@/lib/demo";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { goleCount } from "@gole-number-system/gole-core";
import { Gole } from "@gole-number-system/react-gole";

const ID = "4407021996";
const START = { temp: 25.37, hum: 61.2, kwh: 18452.75, water: 1203.448, aqi: 87, batt: 93 };
type Dev = typeof START;

/** Simulated drift every 2 s (client only). */
function step(d: Dev): Dev {
  return {
    ...d,
    temp: d.temp + (Math.random() - 0.5) * 0.2,
    hum: d.hum + (Math.random() - 0.5) * 0.4,
    kwh: d.kwh + Math.random() * 0.05,
    water: d.water + Math.random() * 0.002,
    aqi: Math.max(10, Math.min(99, d.aqi + Math.round((Math.random() - 0.5) * 4))),
  };
}

export default function Demo() {
  const [dev, setDev] = useState<Dev>(START);
  // Current time: null in the static prerender, set on the client.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => { setDev(step); setNow(new Date()); }, 2000);
    return () => clearInterval(id);
  }, []);

  const hhmm = now ? `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}` : null;

  let rows: [string, number, string][] = [];
  if (now) {
    const frame = { id: ID, ts: Math.floor(now.getTime() / 1000), t: Math.round(dev.temp * 100), h: Math.round(dev.hum * 100), e: Math.round(dev.kwh * 1000) };
    const ascii = JSON.stringify(frame).length;
    const csv = `${frame.id},${frame.ts},${frame.t},${frame.h},${frame.e}`.length;
    const b100 = [frame.id, frame.ts, frame.t, frame.h, frame.e].reduce<number>((a, v) => a + goleCount(String(v)), 0);
    const bin = 4 + 4 + 2 + 2 + 4;
    rows = [
      ["JSON text", ascii, "Readable, largest"],
      ["CSV text (1 byte per digit)", csv, "Common on serial links"],
      ["Base‑100, 1 byte per Gole symbol", b100, "Each byte is 0–99 = one Gole symbol; same density as packed BCD; trivially rendered on a Gole display"],
      ["Packed binary (uint32/int16)", bin, "Smallest; needs conversion before display"],
    ];
  }

  return (
    <DemoShell title="13 · IoT and embedded displays" readme={repoFile("13-iot-and-embedded-displays/README.md")}
      subtitle="Small OLED/LCD screens, smart meters and sensor payloads. Simulated devices updating every 2 s.">
      <section className={s.devices}>
        <div className="card"><h2>Weather node (128×64 OLED)</h2>
          <div className={s.oled}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>NODE <Gole value={ID.slice(-4)} /></span>
              <span>{hhmm ? <Gole value={hhmm} /> : null}</span>
              <span><Gole value={dev.batt} />%</span>
            </div>
            <div className="big"><Gole value={dev.temp.toFixed(2)} /><span style={{ fontSize: 18 }}>°C</span></div>
            <div>RH <Gole value={dev.hum.toFixed(1)} />% · AQI <Gole value={dev.aqi} /></div>
          </div>
          <p className="small muted">Temperature 25.37 → 2 symbols; time → 2; battery → 1.</p>
        </div>
        <div className="card"><h2>Smart electricity meter (LCD)</h2>
          <div className={s.lcd}><Gole value={dev.kwh.toFixed(2)} /> kWh</div>
          <p className="small muted">Meter ID <Gole value={ID} /> · {savingsText(dev.kwh.toFixed(2))}</p>
        </div>
        <div className="card"><h2>Water meter (m³)</h2>
          <div className={s.lcd}><Gole value={dev.water.toFixed(3)} /></div>
          <p className="small muted">3‑decimal reading: the fraction <code>.448</code> pads to <code>.4480</code> → 2 symbols.</p>
        </div>
      </section>
      <section className="card">
        <h2>Payload sizes for one sensor frame</h2>
        <p className="small muted">Frame: device ID, Unix time, temperature (centi °C), humidity (centi %), energy (Wh).</p>
        <table>
          <thead><tr><th>Encoding</th><th>Bytes</th><th>Notes</th></tr></thead>
          <tbody>
            {rows.map(([k, b, n]) => (
              <tr key={k}><td>{k}</td><td className="num" style={{ fontSize: 20 }}><Gole value={b} /></td><td className="small muted">{n}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
    </DemoShell>
  );
}
