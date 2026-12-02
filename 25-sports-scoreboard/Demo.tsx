"use client";

import { useEffect, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole, GoleText } from "@gole-number-system/react-gole";

type Ball = number | "W";
/** [name, runs, balls, 4s, 6s] */
type Batter = [string, number, number, number, number];
type Match = { runs: number; wk: number; balls: number; target: number; over: Ball[]; bat: Batter[] };

const START: Match = { runs: 187, wk: 3, balls: 31 * 6 + 2, target: 312, over: [], bat: [["V. Kohli*", 74, 69, 6, 1], ["S. Iyer", 41, 38, 3, 2]] };
const OUTCOMES: Ball[] = [0, 1, 1, 2, 4, 6, 1, 0, "W"];

/** Bowl one ball (random outcome, called from the click handler only). */
function bowl(st: Match): Match {
  const over = st.balls % 6 === 0 ? [] : [...st.over];
  const out = OUTCOMES[Math.floor(Math.random() * OUTCOMES.length)];
  over.push(out);
  let { runs, wk } = st;
  const bat = st.bat.map((b) => [...b] as Batter);
  const b = bat[0];
  if (out === "W") wk++;
  else { runs += out; b[1] += out; if (out === 4) b[3]++; if (out === 6) b[4]++; }
  b[2]++;
  if (out !== "W" && out % 2 === 1) bat.reverse();
  return { ...st, runs, wk, balls: st.balls + 1, over, bat };
}

const mmss = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

export default function Demo() {
  const [st, setSt] = useState<Match>(START);
  // Football: MM:SS clock, each field one symbol. Starts from a fixed value, ticks after hydration.
  const [sec, setSec] = useState(67 * 60 + 12);
  useEffect(() => {
    const id = setInterval(() => setSec((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const rr = st.runs / (st.balls / 6), need = st.target - st.runs, left = 300 - st.balls;

  return (
    <DemoShell title="25 · Sports scoreboards" readme={repoFile("25-sports-scoreboard/README.md")}
      subtitle="Cricket and football scoreboards. Runs, overs, run-rates and match clocks in Gole. Simulated play.">
      <section className={s.board}>
        <div className={s.row}>
          <div><div className={s.k}>India v Australia · ODI · Hyderabad</div><div className={s.score}><Gole value={st.runs} />/<Gole value={st.wk} /></div></div>
          <div><div className={s.k}>Overs</div><div style={{ fontSize: 40 }}><GoleText decimalSeparator={false}>{`${Math.floor(st.balls / 6)}.${st.balls % 6}`}</GoleText></div></div>
          <div><div className={s.k}>Run rate · Target</div><div style={{ fontSize: 32 }}><Gole value={rr.toFixed(2)} /> · need <Gole value={need} /> off <Gole value={left} /></div></div>
        </div>
        <div className={s.row} style={{ marginTop: 10 }}>
          <div className={s.k}>This over</div>
          <div className={s.balls}>{st.over.map((b, i) => <span key={i}>{b === "W" ? "W" : <Gole value={b} />}</span>)}</div>
          <button onClick={() => setSt(bowl)}>Bowl next ball</button>
        </div>
      </section>

      <section className="card">
        <h2>Batting</h2>
        <table className={s.bat}>
          <thead><tr><th>Batter</th><th className="num">R</th><th className="num">B</th><th className="num">4s</th><th className="num">6s</th><th className="num">SR</th></tr></thead>
          <tbody>
            {st.bat.map(([n, r, b, f, x]) => (
              <tr key={n}>
                <td>{n}</td>
                <td className="num"><Gole value={r} /></td><td className="num"><Gole value={b} /></td>
                <td className="num"><Gole value={f} /></td><td className="num"><Gole value={x} /></td>
                <td className="num"><Gole value={((r / b) * 100).toFixed(2)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={s.foot}>
        <div className={s.k} style={{ opacity: 0.7 }}>Hyderabad FC v Bengaluru FC</div>
        <div className={s.score}><Gole value={2} /> – <Gole value={1} /></div>
        <div className={s.clock}><Gole value={mmss(sec)} /></div>
        <div className="small" style={{ opacity: 0.7 }}>
          Possession <Gole value={54} />% – <Gole value={46} />% · Shots <Gole value={13} /> – <Gole value={9} /> · Attendance <Gole value="28415" />
        </div>
      </section>
    </DemoShell>
  );
}
