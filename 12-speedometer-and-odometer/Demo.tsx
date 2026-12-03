"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { useFrame } from "@/components/AppFrame";
import s from "./Demo.module.css";
import { goleLabel, golePairs, goleSegments, type GoleValue } from "@gole-number-system/gole-core";
import { Gole } from "@/components/Gole";

/** SVG text with only the digits in a Gole <tspan>. */
function SvgGole({ value }: { value: GoleValue }) {
  const { showDecimal } = useFrame();
  if (showDecimal) return <>{goleLabel(String(value))}</>; // switch on: plain decimal, no padding
  return (
    <>
      {goleSegments(String(value)).map((seg, i) =>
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

/** Rounded coordinate, so the prerendered SVG and the browser's render match exactly. */
const r3 = (x: number) => Math.round(x * 1000) / 1000;

type GaugeProps = { max: number; step: number; unit: string; value: number; text: string };

function Gauge({ max, step, unit, value, text }: GaugeProps) {
  const a = (v: number) => (-225 + (v / max) * 270) * (Math.PI / 180);
  const ticks: React.ReactNode[] = [];
  for (let v = 0; v <= max; v += step / 2) {
    const major = v % step === 0, r1 = major ? 88 : 94, ang = a(v);
    ticks.push(
      <Fragment key={v}>
        <line x1={r3(100 * Math.cos(ang))} y1={r3(100 * Math.sin(ang))} x2={r3(r1 * Math.cos(ang))} y2={r3(r1 * Math.sin(ang))}
          stroke="#adb5bd" strokeWidth={major ? 2.5 : 1} />
        {major ? (
          <text x={r3(72 * Math.cos(ang))} y={r3(72 * Math.sin(ang) + 5)} textAnchor="middle" fontSize={15}><SvgGole value={v} /></text>
        ) : null}
      </Fragment>,
    );
  }
  return (
    <svg viewBox="-120 -120 240 200" width="100%">
      <circle r={110} fill="#16191f" stroke="#2b2f36" strokeWidth={2} />
      {ticks}
      <line x1={0} y1={0} x2={0} y2={-92} stroke="#ff6b6b" strokeWidth={3} strokeLinecap="round" transform={`rotate(${-135 + (value / max) * 270})`} />
      <circle r={7} fill="#ff6b6b" />
      <text y={48} textAnchor="middle" fontSize={38}><SvgGole value={text} /></text>
      <text y={70} textAnchor="middle" fontSize={12} fill="#868e96">{unit}</text>
    </svg>
  );
}

const clamp = (v: number) => Math.max(0, Math.min(100, v));
const hhmm = (d: Date) => String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");

export default function Demo() {
  const { showDecimal } = useFrame();
  const [thr, setThr] = useState(35);
  const thrRef = useRef(thr);
  useEffect(() => { thrRef.current = thr; }, [thr]);
  const [car, setCar] = useState({ speed: 0, odo: 48213.4, trip: 312.65 });
  // Current time: null in the static prerender, set on the client.
  const [clock, setClock] = useState<string | null>(null);

  useEffect(() => {
    let t0 = performance.now(), raf = 0;
    let { speed, odo, trip } = { speed: 0, odo: 48213.4, trip: 312.65 };
    const frame = (t: number) => {
      const dt = Math.min(0.1, (t - t0) / 1000); t0 = t;
      const target = thrRef.current * 1.9;
      speed += (target - speed) * dt * 0.8;
      odo += (speed / 3600) * dt * 60; trip += (speed / 3600) * dt * 60; // 60× time-lapse
      setCar({ speed, odo, trip });
      setClock(hhmm(new Date()));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") setThr((v) => clamp(v + 5));
      if (e.key === "ArrowDown") setThr((v) => clamp(v - 5));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const { speed, odo, trip } = car;
  const rpm = 0.8 + (speed % 45) / 45 * 4 + speed / 60;
  const [whole, tenth] = odo.toFixed(1).padStart(8, "0").split("."); // 6 digits + tenth

  return (
    <DemoShell title="12 · Speedometer, odometer and vehicle dashboard"
      subtitle="Gauges whose scale, needle readout and counters use Gole. Use the slider or ↑/↓ keys to drive.">
      <section className={s.dash}>
        <div className={s.panel}><Gauge max={200} step={20} unit="km/h" value={speed} text={String(Math.round(speed))} /></div>
        <div className={s.panel}><Gauge max={8} step={1} unit="× 1000 rpm" value={Math.min(rpm, 8)} text={rpm.toFixed(1)} /></div>
        <div className={s.panel} style={{ display: "grid", gap: 14, alignContent: "center" }}>
          <div>
            <div className={s.k}>Odometer (km)</div>
            <div className={s.odo}>
              {golePairs(whole).map((p, i) => (
                <span key={i} className={s.cell}><span className="gole">{p}</span></span>
              ))}
              <span className={`${s.cell} ${s.tenth}`}><span className="gole">{showDecimal ? tenth : `${tenth}0`}</span></span>
            </div>
          </div>
          <div><div className={s.k}>Trip A (km)</div><div style={{ fontSize: 32 }}><Gole value={trip.toFixed(1)} /></div></div>
          <div>
            <div className={s.k}>Fuel range · Temp · Time</div>
            <div style={{ fontSize: 26 }}>
              <Gole value={Math.max(0, 540 - Math.round(trip))} /> km · <Gole value={92} />°C · {clock ? <Gole value={clock} /> : null}
            </div>
          </div>
        </div>
      </section>
      <section className="card">
        <label>Throttle <input type="range" min={0} max={100} value={thr} onChange={(e) => setThr(+e.target.value)} style={{ width: "60%" }} /></label>
        <p className="small muted">Speed 0–199 km/h fits in at most 2 symbols; 0–99 is always a single symbol. An odometer of 999999.9 km is 4 symbols instead of 7 digits.</p>
      </section>
    </DemoShell>
  );
}
