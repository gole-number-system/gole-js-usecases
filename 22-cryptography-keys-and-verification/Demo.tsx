"use client";

import { Fragment, useEffect, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { goleCount } from "@gole-number-system/gole-core";
import { Gole } from "@gole-number-system/react-gole";

const rand = (n: number) => crypto.getRandomValues(new Uint8Array(n));
const toHex = (bytes: Uint8Array) => [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
const toBig = (bytes: Uint8Array) => BigInt("0x" + toHex(bytes));

/** 60 random decimal digits (as a string: far beyond 2^53). */
function safetyNumber(): string {
  let out = "";
  while (out.length < 60) out += (toBig(rand(16)) % 10n ** 30n).toString().padStart(30, "0");
  return out.slice(0, 60);
}

type Key = { hex: string; dec: string };

export default function Demo() {
  // Random values are created after hydration (crypto differs between prerender and browser).
  const [safety, setSafety] = useState<string | null>(null);
  const [other, setOther] = useState<string | null>(null);
  const [key, setKey] = useState<Key | null>(null);
  const [msg, setMsg] = useState("Gole Number System");
  const [hash20, setHash20] = useState<string | null>(null);

  useEffect(() => {
    setSafety(safetyNumber());
    const k = rand(32);
    setKey({ hex: toHex(k), dec: toBig(k).toString() });
  }, []);

  useEffect(() => {
    let cancelled = false;
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(msg)).then((buf) => {
      if (!cancelled) setHash20(toBig(new Uint8Array(buf)).toString().padStart(78, "0").slice(0, 20));
    });
    return () => { cancelled = true; };
  }, [msg]);

  const regen = () => { setSafety(safetyNumber()); setOther(null); };
  const tamper = () => {
    if (!safety) return;
    const i = Math.floor(Math.random() * 60), d = (+safety[i] + 1 + Math.floor(Math.random() * 8)) % 10;
    setOther(safety.slice(0, i) + d + safety.slice(i + 1));
  };

  const groupsD = safety?.match(/\d{5}/g) ?? [];
  const groupsG = safety?.match(/\d{10}/g) ?? []; // 10 digits = 5 Gole symbols per group
  const diff = safety && other ? [...safety].findIndex((c, i) => c !== other[i]) : -1;
  const g = Math.floor(diff / 10);

  return (
    <DemoShell title="22 · Cryptographic keys and human verification" readme={repoFile("22-cryptography-keys-and-verification/README.md")}
      subtitle="Showing big numbers (keys, hashes, safety numbers) in fewer symbols for people to compare. Gole is a notation, not encryption.">
      <section className="card">
        <h2>Safety number / key fingerprint comparison</h2>
        <p className="small muted">Messaging apps ask two people to compare a 60‑digit number (12 groups of 5). In Gole: 30 symbols in 6 groups of 5. Click to generate a new pair of identities.</p>
        <div className="grid">
          <div>
            <div className="small muted">Decimal (60 digits)</div>
            <div className={s.mono} style={{ fontSize: 18, lineHeight: 1.7 }}>
              {groupsD.map((grp, i) => (i % 4 === 3 ? <Fragment key={i}>{grp}<br /></Fragment> : <Fragment key={i}>{grp} </Fragment>))}
            </div>
          </div>
          <div>
            <div className="small muted">Gole (30 symbols)</div>
            <div className={s.safety}>{groupsG.map((grp, i) => <Gole key={i} value={grp} />)}</div>
          </div>
        </div>
        <p>
          <button className="primary" onClick={regen}>New identities</button>{" "}
          <button onClick={tamper}>Simulate a tampered key (1 digit differs)</button>{" "}
          <span className="small">
            {safety && other && diff >= 0 ? (
              <>Other device shows: <Gole value={other.slice(g * 10, g * 10 + 10)} /> in group {g + 1} — compare it with yours.</>
            ) : null}
          </span>
        </p>
      </section>

      <section className="card">
        <h2>A 256‑bit key in three notations</h2>
        <table>
          <tbody>
            <tr><td className="small muted">Hex (64 chars)</td><td className={s.mono}>{key?.hex}</td></tr>
            <tr><td className="small muted">Decimal</td><td className={s.mono}>{key?.dec}</td></tr>
            <tr><td className="small muted">Gole</td><td className={s.g}>{key ? <Gole value={key.dec} /> : null}</td></tr>
          </tbody>
        </table>
        <p className="small saving">
          {key ? `Hex: 64 characters · Decimal: ${key.dec.length} digits · Gole: ${goleCount(key.dec)} symbols` : null}
        </p>
      </section>

      <section className="card">
        <h2>SHA‑256 of a message, as a decimal checksum</h2>
        <input type="text" aria-label="Message" value={msg} onChange={(e) => setMsg(e.target.value)} style={{ width: "100%" }} />
        <p>
          First 20 decimal digits of the hash: <span className={s.mono}>{hash20}</span> →{" "}
          <span style={{ fontSize: 28 }}>{hash20 ? <Gole value={hash20} /> : null}</span>
        </p>
      </section>
    </DemoShell>
  );
}
