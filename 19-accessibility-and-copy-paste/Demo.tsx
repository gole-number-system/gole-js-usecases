"use client";

import { useEffect, useRef, useState } from "react";
import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import "@/components/gole-pua.css";
import { fromGolePUA, toGole, toGolePUA } from "@gole-number-system/gole-core";
import { Gole } from "@gole-number-system/react-gole";


const V = "Order 4521, ₹1234.50";
const LABEL = "Order 4521, ₹1,234.50";
const PUA_RE = /[-]/;
const puaEscaped = [...toGolePUA(V)]
  .map((c) => { const cp = c.codePointAt(0)!; return cp >= 0xe441 && cp <= 0xe4a4 ? `\\u${cp.toString(16).toUpperCase()}` : c; })
  .join("");
const ACCOUNT = "50100234567891";

export default function Demo() {
  const [pasted, setPasted] = useState("");
  const [copied, setCopied] = useState("");

  // Show the exact markup <Gole label> renders: what a screen reader gets.
  const ariaRef = useRef<HTMLElement>(null);
  const [ariaHtml, setAriaHtml] = useState("");
  useEffect(() => { setAriaHtml(ariaRef.current?.outerHTML ?? ""); }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(ACCOUNT); setCopied(`Copied ${ACCOUNT}`); }
    catch { setCopied("Clipboard blocked (file:// pages may not allow it)"); }
  };

  return (
    <DemoShell title="19 · Accessibility, copy-paste and search" readme={repoFile("19-accessibility-and-copy-paste/README.md")}
      subtitle="Gole changes how numbers look, not what they are. Keep them readable by assistive tech, copyable and searchable.">
      <section className="grid">
        <div className="card"><h2>Ligature build (recommended)</h2>
          <div className={s.sample}><Gole value={V} /></div>
          <p className="small">Underlying text: <code>{toGole(V)}</code></p>
          <p className="small muted">Select it and copy: you get <b>digits</b>. Ctrl+F for <code>4521</code> finds it.</p></div>
        <div className="card"><h2>PUA build</h2>
          <div className={`${s.sample} ${s.pua}`}>{toGolePUA(V)}</div>
          <p className="small">Underlying text: <code>{puaEscaped}</code></p>
          <p className="small muted">Copy gives private-use characters (□ without the font). Keep the decimal value next to it.</p></div>
      </section>
      <section className="card">
        <h2>Paste here to see what was copied</h2>
        <textarea id="paste" aria-label="Paste copied text" className={s.paste} placeholder="Paste copied text…" value={pasted} onChange={(e) => setPasted(e.target.value)} />
        <p className="small">
          {!pasted ? null : PUA_RE.test(pasted)
            ? <>Contains Gole PUA characters → <code>fromGolePUA()</code> gives <b>{fromGolePUA(pasted)}</b></>
            : <>Plain text: <b>{pasted}</b></>}
        </p>
      </section>
      <section className="card">
        <h2>What a screen reader gets</h2>
        <p>Rendered: <span style={{ fontSize: 28 }}><Gole ref={ariaRef} value={V} label={LABEL} /></span></p>
        <pre className={`small ${s.ariaHtml}`}>{ariaHtml}</pre>
        <p className="small muted"><code>role=&quot;img&quot;</code> + <code>aria-label</code> makes assistive tech announce “Order 4521, ₹1,234.50” instead of “zero one two three …”.</p>
      </section>
      <section className="card">
        <h2>Helpful UI patterns</h2>
        <ul>
          <li>Hover / long-press tooltip with the decimal: <span style={{ fontSize: 24 }}><span title="18,452.75 kWh" data-tip className={s.tip}><Gole value="18452.75" /> kWh</span></span></li>
          <li>Copy-decimal button: <span style={{ fontSize: 24 }}><Gole value={ACCOUNT} /></span> <button onClick={copy}>Copy number</button> <span className="small saving">{copied}</span></li>
          <li>User preference: the header toggle <b>Show decimal digits</b> on every demo page switches all numbers back to decimal (CSS only).</li>
          <li>Respect zoom: Gole symbols scale with font-size like any text — never render them as fixed-size images in HTML.</li>
        </ul>
      </section>
    </DemoShell>
  );
}
