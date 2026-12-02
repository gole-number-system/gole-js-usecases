"use client";

import { useEffect, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole } from "@gole-number-system/react-gole";
import { savings } from "@/lib/demo";

type Stock = { s: string; p: number; open: number; cap: number; hi: number; lo: number; vol: number };
type Index = { n: string; v: number; o: number };

const STOCKS: [string, number, number, number, number][] = [
  ["RELIANCE", 2934.55, 3984000000000, 3217.9, 2220.3], ["TCS", 4120.1, 1490000000000, 4592.25, 3311],
  ["HDFCBANK", 1712.4, 1300000000000, 1794, 1363.55], ["INFY", 1876.05, 779000000000, 2006.45, 1358.35],
  ["ITC", 468.9, 586000000000, 528.5, 399.35], ["TATAMOTORS", 982.15, 361000000000, 1179, 606.55],
];
/** Deterministic starting volumes for the static prerender; randomised on mount (simulated data). */
const INITIAL_STOCKS: Stock[] = STOCKS.map(([sym, p, cap, hi, lo], i) => ({ s: sym, p, open: p, cap, hi, lo, vol: 1000000 + i * 1234567 }));
const INITIAL_INDICES: Index[] = [{ n: "NIFTY 50", v: 24315.6, o: 24315.6 }, { n: "SENSEX", v: 80114.25, o: 80114.25 }, { n: "BANK NIFTY", v: 52190.4, o: 52190.4 }];

const pct = (a: number, b: number) => ((a - b) / b) * 100;
const sign = (x: number) => (x >= 0 ? "+" : "−");
const cls = (x: number) => (x >= 0 ? s.up : s.down);

type Market = { stocks: Stock[]; indices: Index[]; flash: number; tick: number };

export default function Demo() {
  const [m, setM] = useState<Market>({ stocks: INITIAL_STOCKS, indices: INITIAL_INDICES, flash: -1, tick: 0 });

  useEffect(() => {
    setM((x) => ({ ...x, stocks: x.stocks.map((q) => ({ ...q, vol: Math.floor(1e6 + Math.random() * 9e6) })) }));
    const id = setInterval(() => {
      setM((x) => {
        const i = Math.floor(Math.random() * x.stocks.length);
        const stocks = x.stocks.map((q, j) =>
          j === i ? { ...q, p: Math.max(1, q.p * (1 + (Math.random() - 0.5) * 0.004)), vol: q.vol + Math.floor(Math.random() * 5000) } : q);
        const indices = x.indices.map((ix) => ({ ...ix, v: ix.v * (1 + (Math.random() - 0.5) * 0.0008) }));
        return { stocks, indices, flash: i, tick: x.tick + 1 };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const { stocks, indices } = m;
  let d = 0, sy = 0;
  stocks.forEach((q) => {
    const ch = q.p - q.open;
    [q.p.toFixed(2), Math.abs(ch).toFixed(2), Math.abs(pct(q.p, q.open)).toFixed(2), String(q.vol), String(Math.round(q.cap / 1e7))]
      .forEach((c) => { const x = savings(c); d += x.digits; sy += x.symbols; });
  });
  const ticker = stocks.map((q) => {
    const c = q.p - q.open;
    return { s: q.s, p: q.p.toFixed(2), c, pc: Math.abs(pct(q.p, q.open)).toFixed(2) };
  });
  const mid = stocks[0].p;

  return (
    <DemoShell title="09 · Stock market dashboard" readme={repoFile("09-stock-market-dashboard/README.md")}
      subtitle="Live-updating quotes, indices, volumes and market caps; simulated data.">
      <div className={s.tick}>
        <div className={s.track}>
          {[0, 1].map((copy) => ticker.map((t) => (
            <span key={`${copy}-${t.s}`} className={s.item}>
              {t.s} <Gole value={t.p} /> <span className={cls(t.c)}>{sign(t.c)}<Gole value={t.pc} />%</span>
            </span>
          )))}
        </div>
      </div>

      <section className="grid">
        {indices.map((x) => {
          const c = x.v - x.o;
          return (
            <div key={x.n} className={`card ${s.idx}`}>
              <div className="small muted">{x.n}</div>
              <div className={s.v}><Gole value={x.v.toFixed(2)} /></div>
              <div className={cls(c)}>{sign(c)}<Gole value={Math.abs(c).toFixed(2)} /> ({sign(c)}<Gole value={Math.abs(pct(x.v, x.o)).toFixed(2)} />%)</div>
            </div>
          );
        })}
      </section>

      <section className="card">
        <h2>Watchlist <span className="small muted">(prices update every second — simulated)</span></h2>
        <table className={s.q}>
          <thead><tr><th>Symbol</th><th className="num">LTP ₹</th><th className="num">Change</th><th className="num">%</th><th className="num">Volume</th><th className="num">Mkt cap ₹</th><th className="num">52w H / L</th></tr></thead>
          <tbody>
            {stocks.map((q, i) => {
              const ch = q.p - q.open;
              // A new key on the updated row remounts it, so the flash animation restarts on every tick.
              return (
                <tr key={i === m.flash ? `${q.s}-${m.tick}` : q.s} className={i === m.flash ? s.flash : undefined}>
                  <td><b>{q.s}</b></td>
                  <td className="num"><Gole value={q.p.toFixed(2)} /></td>
                  <td className={`num ${cls(ch)}`}>{sign(ch)}<Gole value={Math.abs(ch).toFixed(2)} /></td>
                  <td className={`num ${cls(ch)}`}>{sign(ch)}<Gole value={Math.abs(pct(q.p, q.open)).toFixed(2)} />%</td>
                  <td className="num"><Gole value={String(q.vol)} /></td>
                  <td className="num"><Gole value={String(Math.round(q.cap / 1e7))} /> Cr</td>
                  <td className="num small"><Gole value={q.hi.toFixed(2)} /> / <Gole value={q.lo.toFixed(2)} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="small saving">Table numbers: {d} decimal digits → {sy} Gole symbols ({Math.round((1 - sy / d) * 100)}% fewer)</p>
      </section>

      <section className="card">
        <h2>Order book (depth)</h2>
        <table className={s.q}>
          <thead><tr><th className="num">Bid qty</th><th className="num">Bid</th><th className="num">Ask</th><th className="num">Ask qty</th></tr></thead>
          <tbody>
            {[...Array(5).keys()].map((i) => (
              <tr key={i}>
                <td className="num"><Gole value={String(100 + ((i * 3779) % 5000))} /></td>
                <td className={`num ${s.up}`}><Gole value={(mid - 0.05 * (i + 1)).toFixed(2)} /></td>
                <td className={`num ${s.down}`}><Gole value={(mid + 0.05 * (i + 1)).toFixed(2)} /></td>
                <td className="num"><Gole value={String(80 + ((i * 2917) % 4000))} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </DemoShell>
  );
}
