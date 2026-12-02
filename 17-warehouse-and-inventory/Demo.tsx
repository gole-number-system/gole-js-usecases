"use client";

import DemoShell from "@/components/DemoShell";
import { repoFile } from "@/lib/pages";
import s from "./Demo.module.css";
import { Gole } from "@gole-number-system/react-gole";

const PICKS = new Set(["12-03", "05-01", "18-04", "21-02"]);
const RACKS = [2, 5, 9, 12, 18, 21];
const pad2 = (n: number) => String(n).padStart(2, "0");
/** Shelf positions, top level (4) first, as "rack-shelf". */
const SHELF = [4, 3, 2, 1].flatMap((lvl) => RACKS.map((r) => `${pad2(r)}-${pad2(lvl)}`));

type Item = [sku: string, name: string, batch: string, expiry: string, location: string, onHand: number, reorderAt: number];
const ITEMS: Item[] = [
  ["8901234567893", "Thermal labels 100×150", "B2611-0047", "—", "07-12-03-41", 1240, 500],
  ["8901234567817", "Packing tape 48 mm", "B2610-0912", "—", "07-05-01-12", 86, 120],
  ["8906543210985", "ORS sachets", "L26117", "31/05/2028", "11-02-02-07", 4380, 1000],
  ["8901122334455", "Bubble wrap roll", "B2609-0031", "—", "03-18-04-22", 37, 40],
  ["8909988776655", "Hand sanitiser 500 ml", "L25332", "30/09/2027", "11-21-02-03", 912, 300],
];

/** Item names: only the digit runs become Gole (one GoleText per run), words stay plain. */
function NameText({ name }: { name: string }) {
  return <>{name.split(/(\d+)/).map((part, i) => (i % 2 ? <Gole key={i} value={part} /> : part))}</>;
}

export default function Demo() {
  return (
    <DemoShell title="17 · Warehouse and inventory" readme={repoFile("17-warehouse-and-inventory/README.md")}
      subtitle="Bin locations, SKUs, batch numbers, stock levels and pick lists.">
      <section className="grid">
        <div className="card"><h2>Bin label (aisle-rack-shelf-bin)</h2>
          <div className={s.bin}>
            <div className="small muted">LOCATION</div><div className={s.loc}><Gole value="07-12-03-41" /></div>
            <div className="small muted">SKU</div><div style={{ fontSize: 26 }}><Gole value="8901234567893" /></div>
          </div>
          <p className="small muted">Location <code>07-12-03-41</code> = 4 symbols: one per level, readable from across the aisle.</p></div>
        <div className="card"><h2>Pick path — aisle <Gole value="07" /></h2>
          <div className={s.shelf}>
            {SHELF.map((k) => <div key={k} className={PICKS.has(k) ? s.pick : ""}><Gole value={k} /></div>)}
          </div>
          <p className="small muted">Highlighted: rack-shelf positions on this pick list.</p></div>
      </section>
      <section className="card">
        <h2>Stock on hand</h2>
        <table className={s.inv}>
          <thead><tr><th>SKU</th><th>Item</th><th>Batch / lot</th><th>Expiry</th><th>Location</th><th className="num">On hand</th><th className="num">Reorder at</th></tr></thead>
          <tbody>
            {ITEMS.map(([sku, n, b, e, l, q, r]) => (
              <tr key={sku}>
                <td><Gole value={sku} /></td>
                <td><NameText name={n} /></td>
                <td><Gole value={b} /></td>
                <td><Gole value={e} /></td>
                <td><Gole value={l} /></td>
                <td className={q < r ? `num ${s.low}` : "num"}><Gole value={q} /></td>
                <td className="num"><Gole value={r} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </DemoShell>
  );
}
