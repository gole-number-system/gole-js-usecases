"use client";

import { useState } from "react";
import DemoShell from "@/components/DemoShell";
import GoleValue from "@/components/GoleValue";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { type GoleOptions } from "@gole-number-system/gole-core";
import { savings } from "@/lib/demo";

const SAMPLE = `Shipment summary for 30/11/2026:
- 41230 parcels shipped in December, up 11.72% from 36905 in November.
- Average delivery time fell to 31.5 hours; on-time rate is 97.35%.
- Largest consignment: tracking 1863486135148634156, 125 kg, declared value ₹125000.00.
- Forecast for Q1 2027: 128450000000 data points processed across 4500 IoT devices.`;

export default function Demo() {
  const [src, setSrc] = useState(SAMPLE);
  const [grp, setGrp] = useState(true);
  const o: GoleOptions = grp ? { grouping: "," } : {};
  const lines = src.split("\n");
  let d = 0, sy = 0;
  for (const l of lines) { const x = savings(l, o); d += x.digits; sy += x.symbols; }

  return (
    <DemoShell title="21 · AI agents, chatbots and MCP" readme={repoFile("21-ai-agents-and-mcp-server/README.md")}
      subtitle="Post-process AI-generated text so every number is shown in Gole, and give agents Gole tools over MCP.">
      <section className="card">
        <h2>AI answer (paste any model output)</h2>
        <textarea id="src" aria-label="AI answer" className={s.src} value={src} onChange={(e) => setSrc(e.target.value)} />
        <p className="small"><label><input type="checkbox" checked={grp} onChange={(e) => setGrp(e.target.checked)} /> Remove thousands separators inside sentences (<code>grouping: &quot;,&quot;</code>)</label></p>
      </section>
      <section className="card"><h2>Rendered with Gole</h2>
        <div className={s.answer}>{lines.map((l, i) => <p key={i}>{l.trim() ? <GoleValue value={l} {...o} /> : null}</p>)}</div>
        <p className="small saving">{`${d} digits → ${sy} Gole symbols (${d ? Math.round((1 - sy / d) * 100) : 0}% fewer)`}</p>
      </section>
      <section className="card small">
        <h2>Give agents Gole tools (MCP)</h2>
        <p><code>gole_mcp_server.py</code> exposes <code>to_gole</code>, <code>from_gole</code>, <code>gole_pairs</code>, <code>explain_number</code>, <code>gole_symbol_info</code> and <code>compare_sizes</code>. Run <code>python3 test_client.py</code> to try it. See the README for Claude Desktop / Claude Code configuration.</p>
      </section>
    </DemoShell>
  );
}
