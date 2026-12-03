"use client";

import { Fragment, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { useFrame } from "@/components/AppFrame";
import { savingsText } from "@/lib/demo";
import s from "./Demo.module.css";
import { goleLabel, goleSegments, type GoleOptions, type GoleValue } from "@gole-number-system/gole-core";
import { Gole } from "@/components/Gole";

/** In SVG, use <tspan class="g"> for digits and plain text for everything else. */
function SvgText({ v, o }: { v: GoleValue; o?: GoleOptions }) {
  const { showDecimal } = useFrame();
  if (showDecimal) return <>{goleLabel(String(v), o)}</>; // switch on: plain decimal, no padding
  return (
    <>
      {goleSegments(String(v), o).map((seg, i) =>
        seg.type === "number" ? (
          <Fragment key={i}>
            <tspan className={s.g}>{seg.integer}</tspan>
            {seg.separator}
            {seg.fraction ? <tspan className={s.g}>{seg.fraction}</tspan> : null}
          </Fragment>
        ) : (
          <Fragment key={i}>{seg.text}</Fragment>
        ),
      )}
    </>
  );
}

const nice = (max: number) => { const p = 10 ** Math.floor(Math.log10(max)); return Math.ceil(max / p) * p; };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PARCELS = [18240, 19985, 23410, 22875, 26120, 27940, 25310, 29880, 31455, 34120, 36905, 41230];
const REVENUE = [412.5, 438.2, 501.75, 489.1, 560.4, 598.95, 571.3, 640.2, 688.75, 731.6, 802.15, 905.4]; // ₹ lakh

const KPIS: [string, string][] = [
  ["Parcels this year", PARCELS.reduce((a, b) => a + b).toString()],
  ["Revenue (₹ lakh)", REVENUE.reduce((a, b) => a + b).toFixed(2)],
  ["On-time %", "97.35"],
  ["Avg. delivery (h)", "31.5"],
];

function BarChart() {
  const W = 760, Hh = 300, L = 60, B = 40, T = 20, max = nice(Math.max(...PARCELS));
  const y = (v: number) => Hh - B - ((Hh - B - T) * v) / max, bw = (W - L - 10) / PARCELS.length;
  return (
    <svg className={s.chart} viewBox="0 0 760 300" width="100%">
      {[...Array(6).keys()].map((t) => {
        const v = (max / 5) * t;
        return (
          <Fragment key={t}>
            <line x1={L} x2={W} y1={y(v)} y2={y(v)} stroke="#eee" />
            <text x={L - 8} y={y(v) + 4} textAnchor="end"><SvgText v={v} /></text>
          </Fragment>
        );
      })}
      {PARCELS.map((v, i) => {
        const x = L + i * bw + 6;
        return (
          <Fragment key={i}>
            <rect x={x} y={y(v)} width={bw - 12} height={Hh - B - y(v)} fill="#e8590c" rx={3}><title>{`${MONTHS[i]}: ${v}`}</title></rect>
            <text x={x + (bw - 12) / 2} y={y(v) - 6} textAnchor="middle" style={{ fontSize: 12 }}><SvgText v={v} /></text>
            <text x={x + (bw - 12) / 2} y={Hh - B + 18} textAnchor="middle">{MONTHS[i]}</text>
          </Fragment>
        );
      })}
    </svg>
  );
}

function LineChart({ onHover }: { onHover: (i: number) => void }) {
  const W = 520, Hh = 280, L = 56, B = 36, T = 16, max = nice(Math.max(...REVENUE));
  const x = (i: number) => L + ((W - L - 16) * i) / (REVENUE.length - 1), y = (v: number) => Hh - B - ((Hh - B - T) * v) / max;
  return (
    <svg className={s.chart} viewBox="0 0 520 280" width="100%">
      {[...Array(5).keys()].map((t) => {
        const v = (max / 4) * t;
        return (
          <Fragment key={t}>
            <line x1={L} x2={W} y1={y(v)} y2={y(v)} stroke="#eee" />
            <text x={L - 8} y={y(v) + 4} textAnchor="end"><SvgText v={v} /></text>
          </Fragment>
        );
      })}
      <polyline fill="none" stroke="#1c1c1e" strokeWidth={2.5} points={REVENUE.map((v, i) => `${x(i)},${y(v)}`).join(" ")} />
      {REVENUE.map((v, i) => (
        <Fragment key={i}>
          <circle cx={x(i)} cy={y(v)} r={5} fill="#e8590c" style={{ cursor: "pointer" }} onMouseEnter={() => onHover(i)} />
          {i % 2 === 0 ? (
            <text x={x(i)} y={Hh - B + 18} textAnchor="middle"><SvgText v={String(i + 1).padStart(2, "0") + "/26"} /></text>
          ) : null}
        </Fragment>
      ))}
    </svg>
  );
}

const REGIONS: [string, number][] = [["South", 38.5], ["West", 27.25], ["North", 21.75], ["East", 12.5]];
const COLORS = ["#e8590c", "#1c1c1e", "#868e96", "#ffc078"];

function Donut() {
  let a0 = -Math.PI / 2;
  const slices = REGIONS.map(([k, v], i) => {
    const a1 = a0 + (v / 100) * 2 * Math.PI, R = 100, r = 58, cx = 150, cy = 130, large = a1 - a0 > Math.PI ? 1 : 0;
    const p = (a: number, rad: number) => `${r3(cx + rad * Math.cos(a))},${r3(cy + rad * Math.sin(a))}`;
    const d = `M${p(a0, R)} A${R},${R} 0 ${large} 1 ${p(a1, R)} L${p(a1, r)} A${r},${r} 0 ${large} 0 ${p(a0, r)}Z`;
    const am = (a0 + a1) / 2;
    a0 = a1;
    return (
      <Fragment key={k}>
        <path d={d} fill={COLORS[i]} />
        <text x={r3(cx + 80 * Math.cos(am))} y={r3(cy + 80 * Math.sin(am) + 4)} textAnchor="middle" style={{ fill: "#fff", fontSize: 12 }}><SvgText v={v} /></text>
        <rect x={20 + i * 70} y={252} width={10} height={10} fill={COLORS[i]} />
        <text x={34 + i * 70} y={261}>{k}</text>
      </Fragment>
    );
  });
  return (
    <svg className={s.chart} viewBox="0 0 300 280" width="100%">
      {slices}
      <text x={150} y={128} textAnchor="middle" style={{ fontSize: 22, fill: "#1c1c1e" }}><SvgText v="100" />%</text>
      <text x={150} y={148} textAnchor="middle" style={{ fontSize: 11 }}>of parcels</text>
    </svg>
  );
}

/** Round SVG coordinates: Node (prerender) and browsers can differ in the last digit of sin/cos → hydration mismatch. */
const r3 = (n: number) => Math.round(n * 1000) / 1000;

export default function Demo() {
  const [tip, setTip] = useState(11);

  return (
    <DemoShell title="10 · Charts and data visualization"
      subtitle="Axis ticks, data labels, tooltips and KPI tiles in Gole. Dependency-free SVG.">
      <section className="grid">
        {KPIS.map(([k, v]) => (
          <div key={k} className={`card ${s.kpi}`}>
            <div className="small muted">{k}</div>
            <div className={s.v}><Gole value={v} /></div>
            <div className="small saving">{savingsText(v)}</div>
          </div>
        ))}
      </section>
      <section className="card"><h2>Monthly parcels shipped (bar, with data labels)</h2><BarChart /></section>
      <section className="grid">
        <div className="card">
          <h2>Revenue ₹ (line, hover for tooltip)</h2>
          <LineChart onHover={setTip} />
          <div className="small">
            <b>{MONTHS[tip]} 2026</b>: ₹<Gole value={REVENUE[tip].toFixed(2)} /> lakh <span className="muted">({REVENUE[tip].toFixed(2)})</span>
          </div>
        </div>
        <div className="card"><h2>Share by region (donut)</h2><Donut /></div>
      </section>
    </DemoShell>
  );
}
