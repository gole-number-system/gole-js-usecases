"use client";

import { useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { golePairs, toGolePUA } from "@gole-number-system/gole-core";
import { Gole } from "@gole-number-system/react-gole";

type Row = [label: string, bytes: number, note: string];

function sizes(v: string): Row[] {
  const pairs = golePairs(v), pua = toGolePUA(v);
  const bin = Math.max(1, Math.ceil(BigInt(v).toString(2).length / 8));
  const enc = new TextEncoder();
  return [
    ["Glyphs on screen — decimal", v.length, "characters to draw"],
    ["Glyphs on screen — Gole", pairs.length, "symbols to draw"],
    ["ASCII / UTF‑8 decimal text", enc.encode(v).length, "1 byte per digit"],
    ["Gole PUA text, UTF‑8", enc.encode(pua).length, "3 bytes per PUA character — don't store this"],
    ["Gole PUA text, UTF‑16 (JS strings)", pua.length * 2, "2 bytes per character"],
    ["Base‑100 bytes", pairs.length, "1 byte per Gole symbol (0–99)"],
    ["Binary integer", bin, "densest; needs division to display"],
  ];
}

export default function Demo() {
  const [input, setInput] = useState("1863486135148634156");
  const v = input.replace(/\D/g, "") || "0";
  const rows = sizes(v);
  const max = Math.max(...rows.map((r) => r[1]));
  const hex = golePairs(v).map((p) => (+p).toString(16).padStart(2, "0")).join(" ");

  return (
    <DemoShell title="20 · Data storage and encoding" readme={repoFile("20-data-storage-and-encoding/README.md")}
      subtitle="How many bytes does a number take in each representation? Display vs. storage, measured live.">
      <section className="card">
        <input id="v" type="text" aria-label="Number" value={input} onChange={(e) => setInput(e.target.value)} style={{ width: "100%", fontSize: 20 }} />
        <p className="big" style={{ margin: "12px 0" }}><Gole value={v} /></p>
        <table className={s.sizes}>
          <thead><tr><th>Representation</th><th className="num">Bytes</th><th style={{ width: "45%" }}></th><th>Notes</th></tr></thead>
          <tbody>
            {rows.map(([k, b, n]) => (
              <tr key={k}>
                <td>{k}</td>
                <td className="num" style={{ fontSize: 20 }}><Gole value={b} /> <span className="small muted">({b})</span></td>
                <td><div className={s.bar} style={{ width: `${(b / max) * 100}%` }}></div></td>
                <td className="small muted">{n}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="small muted">Base‑100 bytes: <code>{hex}</code></p>
      </section>
    </DemoShell>
  );
}
