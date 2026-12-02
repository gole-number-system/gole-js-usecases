// Runs the official @gole-number-system/gole-core (the code the Next.js site uses) against the
// official Gole test vectors (tests/gole_vectors.json). Usage: npx tsx tests/test_gole_core.ts
import { readFileSync } from "node:fs";
import * as G from "@gole-number-system/gole-core";

type Vector = { function: string; input: { type: string; value: string }; options?: G.GoleOptions; expected?: unknown; throws?: string };
const { vectors } = JSON.parse(readFileSync(new URL("./gole_vectors.json", import.meta.url), "utf8")) as { vectors: Vector[] };

const toValue = ({ type, value }: Vector["input"]): G.GoleValue => (type === "bigint" ? BigInt(value) : type === "string" ? value : Number(value));
const fn: Record<string, (v: never, o: G.GoleOptions) => unknown> = {
  toGole: G.toGole, toGolePua: G.toGolePUA, golePairs: G.golePairs, goleCount: G.goleCount,
  goleLabel: G.goleLabel, fromGole: G.fromGole, fromGolePua: G.fromGolePUA,
};
let pass = 0, fail = 0, skip = 0;
for (const v of vectors) {
  const f = fn[v.function];
  if (!f) { skip++; continue; }
  const input = v.function.startsWith("from") ? v.input.value : toValue(v.input);
  let got: unknown;
  try { got = f(input as never, v.options || {}); } catch (e) { got = { throws: (e as Error).constructor.name }; }
  if (typeof got === "number" && Number.isNaN(got)) got = "NaN";
  const want = "throws" in v ? { throws: v.throws } : v.expected;
  if (JSON.stringify(got) === JSON.stringify(want)) pass++;
  else { fail++; console.log("FAIL", v.function, JSON.stringify(v.input), JSON.stringify(v.options), "got", JSON.stringify(got), "want", JSON.stringify(want)); }
}
console.log(`${pass} passed, ${fail} failed, ${skip} skipped`);
process.exit(fail ? 1 : 0);
