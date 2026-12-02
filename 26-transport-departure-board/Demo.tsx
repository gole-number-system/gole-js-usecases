"use client";

import { useEffect, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole } from "@gole-number-system/react-gole";

/** [time, train, to, platform, coach positions, delay min] */
const RAIL: [string, string, string, string, string, number][] = [
  ["06:25", "12760", "Chennai Central", "4", "A1 B1-B6 S1-S9", 0], ["07:10", "17064", "Mumbai CSMT", "1", "S1-S12 B1-B4", 12], ["09:55", "12723", "New Delhi", "7", "H1 A1-A3 B1-B8", 0],
  ["11:40", "12785", "KSR Bengaluru", "2", "B1-B10 S1-S6", 35], ["13:05", "18046", "Shalimar", "10", "S1-S14", 0],
];
/** [time, flight, to, gate, delay min] */
const AIR: [string, string, string, string, number][] = [
  ["06:40", "6E 6172", "Bengaluru", "12", 0], ["07:15", "AI 2803", "Delhi", "21A", 15], ["08:05", "UK 830", "Mumbai", "7", 0], ["09:30", "EK 527", "Dubai", "31", 0], ["10:55", "QP 1342", "Goa", "4", 40],
];
const TICKET = [["PNR", "4521367890"], ["Train", "12723 Telangana Exp"], ["Date", "30/11/2026"], ["Departure", "09:55"], ["Coach / berth", "B4 / 37 (LB)"], ["Fare", "₹1745.00"], ["Distance", "1678 km"]];

function Status({ delay }: { delay: number }) {
  return delay ? <span className={s.late}>Late <Gole value={delay} /> min</span> : <span className={s.ontime}>On time</span>;
}

export default function Demo() {
  // Current time is browser-only: empty in the prerender, set after hydration.
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const id = setInterval(() => setNow(new Date().toLocaleTimeString("en-GB")), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <DemoShell title="26 · Transport: departure boards and tickets" readme={repoFile("26-transport-departure-board/README.md")}
      subtitle="Railway and airport boards with train/flight numbers, times, platforms, PNR and seats. Simulated timetable.">
      <section className={s.dep}>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#fff" }}>
          <b>Secunderabad Jn — Departures</b>
          <span style={{ fontSize: 26, color: "#fff" }}>{now ? <Gole value={now} /> : null}</span>
        </div>
        <table>
          <thead><tr><th>Time</th><th>Train</th><th>To</th><th>Plat.</th><th>Coach pos.</th><th>Status</th></tr></thead>
          <tbody>
            {RAIL.map((r) => (
              <tr key={r[1]}>
                <td><Gole value={r[0]} /></td><td><Gole value={r[1]} /></td><td>{r[2]}</td><td><Gole value={r[3]} /></td>
                <td style={{ fontSize: 18 }}><Gole value={r[4]} /></td><td><Status delay={r[5]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className={s.dep}>
        <div style={{ color: "#fff" }}><b>RGIA Hyderabad — Departures</b></div>
        <table>
          <thead><tr><th>Time</th><th>Flight</th><th>To</th><th>Gate</th><th>Status</th></tr></thead>
          <tbody>
            {AIR.map((r) => (
              <tr key={r[1]}>
                <td><Gole value={r[0]} /></td><td><Gole value={r[1]} /></td><td>{r[2]}</td><td><Gole value={r[3]} /></td><td><Status delay={r[4]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="card">
        <h2>Ticket</h2>
        <div className={s.ticket}>
          <table>
            <tbody>
              {TICKET.map(([k, v]) => <tr key={k}><td className="small muted">{k}</td><td><Gole value={v} /></td></tr>)}
            </tbody>
          </table>
        </div>
      </section>
    </DemoShell>
  );
}
