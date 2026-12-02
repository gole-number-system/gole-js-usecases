"use client";

import { useEffect, useRef, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole } from "@gole-number-system/react-gole";

const pad = (n: number) => String(n).padStart(2, "0");
const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const ZONES: [string, string][] = [["Hyderabad", "Asia/Kolkata"], ["Dubai", "Asia/Dubai"], ["London", "Europe/London"], ["New York", "America/New_York"], ["Tokyo", "Asia/Tokyo"], ["Sydney", "Australia/Sydney"]];

/** Stopwatch: MM:SS.cc — every field one symbol. */
const fmt = (ms: number) => `${pad(Math.floor(ms / 60000) % 100)}:${pad(Math.floor(ms / 1000) % 60)}.${pad(Math.floor(ms / 10) % 100)}`;

/** Round SVG coordinates: Node (prerender) and browsers can differ in the last digit of sin/cos → hydration mismatch. */
const r3 = (n: number) => Math.round(n * 1000) / 1000;

export default function Demo() {
  // Current time is only known in the browser: null during prerender, then ticks every second.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Stopwatch state: accumulated ms + start mark while running.
  const start = useRef(0);
  const acc = useRef(0);
  const [running, setRunning] = useState(false);
  const [ms, setMs] = useState(0);
  const [laps, setLaps] = useState<string[]>([]);
  const elapsed = () => acc.current + (running ? performance.now() - start.current : 0);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    const draw = () => { setMs(acc.current + performance.now() - start.current); raf = requestAnimationFrame(draw); };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const startStop = () => {
    if (running) { acc.current += performance.now() - start.current; setMs(acc.current); setRunning(false); }
    else { start.current = performance.now(); setRunning(true); }
  };
  const lap = () => setLaps((l) => [fmt(elapsed()), ...l]);
  const reset = () => { acc.current = 0; start.current = performance.now(); setLaps([]); setMs(0); };

  const sec = now ? now.getSeconds() : 0;
  const min = now ? now.getMinutes() + sec / 60 : 0;
  const hr = now ? (now.getHours() % 12) + min / 60 : 0;

  return (
    <DemoShell title="04 · Gole Clock (digital, analog, world time, stopwatch)" readme={repoFile("04-digital-and-analog-clock/README.md")}
      subtitle="Every clock field (00–59, 00–23) is exactly one Gole symbol: HH:MM:SS is 3 symbols.">
      <section className="card">
        <h2>Digital clock</h2>
        <div className={s.digital}>
          {/* Build the time from fixed two-digit fields, render each field as one symbol. */}
          {now ? (
            <>
              <span className="gole">{pad(now.getHours())}</span><span className={s.colon}>:</span>
              <span className="gole">{pad(now.getMinutes())}</span><span className={s.colon}>:</span>
              <span className="gole">{pad(now.getSeconds())}</span>
            </>
          ) : null}
        </div>
        <p className="small muted" style={{ textAlign: "center" }}>6 digits → 3 symbols. Each field is always one glyph, so the clock never changes width.</p>
      </section>

      <section className="grid">
        <div className="card"><h2>Analog dial with Gole hour marks</h2>
          {/* Hour marks 01..12 and minute marks 05..55 as Gole symbols. */}
          <svg className={s.dial} viewBox="-110 -110 220 220" width="100%" style={{ maxWidth: 320, display: "block", margin: "auto" }}>
            <circle r={104} fill="#fff" stroke="#1c1c1e" strokeWidth={3} />
            {HOURS.map((h) => {
              const a = (h / 12) * 2 * Math.PI;
              return (
                <g key={h}>
                  <text x={r3(78 * Math.sin(a))} y={r3(-78 * Math.cos(a) + 8)} textAnchor="middle" fontSize={22}>{pad(h)}</text>
                  <text x={r3(96 * Math.sin(a))} y={r3(-96 * Math.cos(a) + 4)} textAnchor="middle" fontSize={10} fill="#999">{pad((h * 5) % 60)}</text>
                </g>
              );
            })}
            <line stroke="#1c1c1e" strokeWidth={6} strokeLinecap="round" y2={-48} transform={`rotate(${hr * 30})`} />
            <line stroke="#1c1c1e" strokeWidth={4} strokeLinecap="round" y2={-70} transform={`rotate(${min * 6})`} />
            <line stroke="#e8590c" strokeWidth={2} y2={-82} transform={`rotate(${sec * 6})`} />
            <circle r={5} fill="#e8590c" />
          </svg>
        </div>
        <div className="card"><h2>World clock</h2>
          <table>
            <tbody>
              {now
                ? ZONES.map(([city, tz]) => (
                    <tr key={city}>
                      <td>{city}</td>
                      <td className="num" style={{ fontSize: 26 }}><Gole value={now.toLocaleTimeString("en-GB", { timeZone: tz, hour12: false })} /></td>
                    </tr>
                  ))
                : null}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <h2>Stopwatch (centiseconds)</h2>
        <div className={s.stopwatch}><Gole value={fmt(ms)} /></div>
        <p style={{ textAlign: "center" }}>
          <button className="primary" onClick={startStop}>{running ? "Stop" : "Start"}</button>{" "}
          <button onClick={lap}>Lap</button>{" "}
          <button onClick={reset}>Reset</button>
        </p>
        <ol className="small">
          {laps.map((l, i) => <li key={laps.length - i} style={{ fontSize: 22 }}><Gole value={l} /></li>)}
        </ol>
      </section>
    </DemoShell>
  );
}
