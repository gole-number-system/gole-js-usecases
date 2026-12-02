"use client";

import { useEffect, useReducer, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { savingsText } from "@/lib/demo";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { golePairs } from "@gole-number-system/gole-core";
import { Gole } from "@gole-number-system/react-gole";

// ---------------- calculator (BigInt-free, uses JS numbers; display rounds to 10 dp) ----------------
const KEYS = ["C", "±", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "−", "1", "2", "3", "+", "0", "00", ".", "="];
type Op = "+" | "−" | "×" | "÷";
const OPS: Record<Op, (a: number, b: number) => number> = { "+": (a, b) => a + b, "−": (a, b) => a - b, "×": (a, b) => a * b, "÷": (a, b) => a / b };
const KEYMAP: Record<string, string> = { "/": "÷", "*": "×", "-": "−", "+": "+", Enter: "=", "=": "=", Escape: "C", ".": "." };
const tidy = (n: number) => (Number.isFinite(n) ? String(+n.toFixed(10)) : "Error");

type Calc = { cur: string; prev: string | null; op: Op | null; fresh: boolean };
const INIT: Calc = { cur: "0", prev: null, op: null, fresh: true };

function press(st: Calc, k: string): Calc {
  let { cur, prev, op, fresh } = st;
  if (/^\d+$/.test(k) || k === ".") {
    if (fresh) { cur = k === "." ? "0." : k === "00" ? "0" : k; fresh = false; }
    else if (!(k === "." && cur.includes("."))) cur = cur === "0" && k !== "." ? k.replace(/^0+/, "") || "0" : cur + k;
  } else if (k === "C") return INIT;
  else if (k === "±") cur = cur.startsWith("-") ? cur.slice(1) : "-" + cur;
  else if (k === "%") cur = tidy(+cur / 100);
  else if (k === "=") { if (op) { cur = tidy(OPS[op](Number(prev), +cur)); prev = null; op = null; fresh = true; } }
  else { if (op && !fresh) cur = tidy(OPS[op](Number(prev), +cur)); prev = cur; op = k as Op; fresh = true; }
  return { cur, prev, op, fresh };
}

// ---------------- base-100 column addition ----------------
function addBase100(a: string, b: string) {
  const pa = golePairs(a).map(Number), pb = golePairs(b).map(Number);
  const n = Math.max(pa.length, pb.length);
  while (pa.length < n) pa.unshift(0);
  while (pb.length < n) pb.unshift(0);
  const out: number[] = [], carries: number[] = Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const sum = pa[i] + pb[i] + carries[i + 1];
    out[i] = sum % 100; carries[i] = sum >= 100 ? 1 : 0;
  }
  if (carries[0]) out.unshift(1);
  return { pa, pb, out, carries };
}

const p2 = (n: number) => String(n).padStart(2, "0");

export default function Demo() {
  const [calc, dispatch] = useReducer(press, INIT);
  const { cur, prev, op } = calc;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) dispatch(e.key);
      else if (KEYMAP[e.key]) dispatch(KEYMAP[e.key]);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const [aIn, setA] = useState("987654321");
  const [bIn, setB] = useState("123456789");
  const a = aIn.replace(/\D/g, "") || "0", b = bIn.replace(/\D/g, "") || "0";
  const { pa, pb, out, carries } = addBase100(a, b);
  const w = out.length;
  const padL = (arr: (number | null)[]) => (Array(w - arr.length).fill(null) as (number | null)[]).concat(arr);
  const row = (arr: (number | null)[], cls?: string) => (
    <tr>
      {padL(arr).map((n, i) => (
        <td key={i} className={cls}>
          {cls ? (n ? "+1" : "") : n === null ? "" : <span className="gole">{p2(n)}</span>}
        </td>
      ))}
    </tr>
  );
  const exact = (BigInt(a) + BigInt(b)).toString();
  const got = out.map((n, i) => (i ? p2(n) : String(n))).join("");

  return (
    <DemoShell title="05 · Gole Calculator" readme={repoFile("05-calculator/README.md")}
      subtitle="Type in decimal, read the result in Gole. Plus base-100 column arithmetic with carries.">
      <section className="grid">
        <div className={`card ${s.calc}`}>
          <div className={s.screen}>
            <div className={s.expr}>{prev !== null ? <><Gole value={prev} /> {op}</> : null}</div>
            <div className={s.val}><Gole value={cur} /></div>
          </div>
          <div className={s.keys}>
            {KEYS.map((k) => (
              // you type decimal digits; the display shows Gole
              <button key={k} className={"÷×−+".includes(k) ? s.op : k === "=" ? s.eq : ""} aria-label={k} onClick={() => dispatch(k)}>{k}</button>
            ))}
          </div>
          <p className="small muted">{cur === "Error" ? "" : savingsText(cur)}</p>
        </div>
        <div className="card">
          <h2>Base-100 column addition</h2>
          <p className="small muted">Gole arithmetic works like decimal arithmetic, but each column holds 00–99 and a carry happens when a column exceeds 99.</p>
          <p>
            <input type="text" aria-label="First number" value={aIn} onChange={(e) => setA(e.target.value)} style={{ width: "45%" }} /> +{" "}
            <input type="text" aria-label="Second number" value={bIn} onChange={(e) => setB(e.target.value)} style={{ width: "45%" }} />
          </p>
          <table className={s.add}>
            <tbody>
              {row(pa.map((_, j) => carries[j + 1]), s.carry)}
              {row(pa)}
              {row(pb)}
              <tr><td colSpan={w} style={{ borderBottom: "2px solid #1c1c1e", padding: 0 }}></td></tr>
              {row(out)}
              <tr>{padL(out).map((n, i) => <td key={i} className="small muted">{n === null ? "" : p2(n)}</td>)}</tr>
            </tbody>
          </table>
          <p className="small">Decimal check: {a} + {b} = <b>{exact}</b> {got === exact ? "✓" : "✗ " + got}</p>
        </div>
      </section>
    </DemoShell>
  );
}
