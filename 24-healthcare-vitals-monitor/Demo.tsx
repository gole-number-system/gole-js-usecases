"use client";

import { useEffect, useRef, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole } from "@gole-number-system/react-gole";

type Vitals = { hr: number; sp: number; sys: number; dia: number; rr: number; tp: number };
const START: Vitals = { hr: 78, sp: 97, sys: 122, dia: 78, rr: 16, tp: 36.8 };

const MEDS = [["08:00", "Paracetamol", "650 mg", "—"], ["12:00", "Ceftriaxone", "1 g", "—"], ["14:30", "Normal saline", "500 ml", "83 ml/h"], ["20:00", "Pantoprazole", "40 mg", "—"]];

function beat(x: number): number {
  const p = x % 1;
  return p < 0.05 ? 35 : p < 0.08 ? 60 : p < 0.1 ? 10 : p < 0.12 ? 40 : p > 0.3 && p < 0.4 ? 30 : 35;
}

/** One random-walk step (simulated patient). */
function step(v: Vitals): Vitals {
  return {
    ...v,
    hr: Math.round(Math.min(140, Math.max(48, v.hr + (Math.random() - 0.5) * 4))),
    sp: Math.round(Math.min(100, Math.max(86, v.sp + (Math.random() - 0.55) * 2))),
    rr: Math.round(Math.min(30, Math.max(10, v.rr + (Math.random() - 0.5) * 2))),
    tp: Math.round((v.tp + (Math.random() - 0.5) * 0.1) * 10) / 10,
  };
}

export default function Demo() {
  // Prerender shows the fixed starting vitals; random walk and clock start after hydration.
  const [v, setV] = useState<Vitals>(START);
  const [clock, setClock] = useState<string | null>(null);
  const hrRef = useRef(START.hr);
  const ecgRef = useRef<SVGPolylineElement>(null);
  const plethRef = useRef<SVGPolylineElement>(null);

  useEffect(() => { hrRef.current = v.hr; }, [v.hr]);

  // Waveforms: 50 updates/s written straight to the SVG, outside React state.
  useEffect(() => {
    let t = 0;
    const ecg: number[] = [], pl: number[] = [];
    const id = setInterval(() => {
      t += 0.02 * (hrRef.current / 60);
      ecg.push(beat(t));
      pl.push(35 - 22 * Math.max(0, Math.sin(((t % 1) - 0.15) * Math.PI * 1.6)));
      if (ecg.length > 300) { ecg.shift(); pl.shift(); }
      ecgRef.current?.setAttribute("points", ecg.map((y, i) => `${i * 2},${y}`).join(" "));
      plethRef.current?.setAttribute("points", pl.map((y, i) => `${i * 2},${y}`).join(" "));
    }, 20);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const vitals = () => { setV(step); setClock(new Date().toLocaleTimeString("en-GB")); };
    vitals();
    const id = setInterval(vitals, 2000);
    return () => clearInterval(id);
  }, []);

  const map = Math.round((v.sys + 2 * v.dia) / 3);

  return (
    <DemoShell title="24 · Healthcare: bedside vitals monitor" readme={repoFile("24-healthcare-vitals-monitor/README.md")}
      subtitle="Simulated patient. Every vital sign is 1–2 Gole symbols, so readings can be larger at a glance. Not a medical device.">
      <section className={s.mon}>
        <div>
          <svg className={s.wave} viewBox="0 0 600 70" preserveAspectRatio="none"><polyline ref={ecgRef} fill="none" stroke="#51cf66" strokeWidth={2} /></svg>
          <svg className={s.wave} viewBox="0 0 600 70" preserveAspectRatio="none"><polyline ref={plethRef} fill="none" stroke="#4dabf7" strokeWidth={2} /></svg>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, opacity: 0.8 }}>
            <span>Bed <Gole value="12" /> · MRN <Gole value="2026114587" /></span>
            <span>{clock ? <Gole value={clock} /> : null}</span>
          </div>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          <div className={`${s.tile} ${s.hr}`}><div className={s.k}>HR bpm</div><div className={s.v}><Gole value={v.hr} /></div></div>
          <div className={`${s.tile} ${s.sp}`}><div className={s.k}>SpO₂ %</div><div className={v.sp < 90 ? `${s.v} ${s.alarm}` : s.v}><Gole value={v.sp} /></div></div>
        </div>
        <div className={`${s.tile} ${s.bp}`}>
          <div className={s.k}>NIBP mmHg (MAP)</div>
          <div className={s.v}><Gole value={v.sys} />/<Gole value={v.dia} /> <span style={{ fontSize: 28 }}>(<Gole value={map} />)</span></div>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          <div className={`${s.tile} ${s.rr}`}><div className={s.k}>RR /min</div><div className={s.v} style={{ fontSize: 40 }}><Gole value={v.rr} /></div></div>
          <div className={`${s.tile} ${s.tp}`}><div className={s.k}>Temp °C</div><div className={s.v} style={{ fontSize: 40 }}><Gole value={v.tp.toFixed(1)} /></div></div>
        </div>
      </section>
      <section className="card">
        <h2>Medication schedule</h2>
        <table>
          <thead><tr><th>Time</th><th>Drug</th><th className="num">Dose</th><th className="num">Rate</th></tr></thead>
          <tbody>
            {MEDS.map((r) => (
              <tr key={r[0]}>
                <td style={{ fontSize: 20 }}><Gole value={r[0]} /></td><td>{r[1]}</td>
                <td className="num" style={{ fontSize: 20 }}><Gole value={r[2]} /></td>
                <td className="num" style={{ fontSize: 20 }}><Gole value={r[3]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </DemoShell>
  );
}
