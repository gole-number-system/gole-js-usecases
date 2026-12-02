"""Run shared/gole.py against the official Gole test vectors. Usage: python3 tests/test_gole_py.py"""
import json, math, pathlib, sys
from decimal import Decimal
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "shared"))
import gole as G

vectors = json.loads((pathlib.Path(__file__).parent / "gole_vectors.json").read_text(encoding="utf-8"))["vectors"]
FN = {"toGole": G.to_gole, "toGolePua": G.to_gole_pua, "golePairs": G.gole_pairs, "goleCount": G.gole_count,
      "goleLabel": G.gole_label, "fromGolePua": G.from_gole_pua, "fromGole": G.from_gole}
OPT = {"minPairs": "min_pairs", "decimalSeparator": "decimal_separator"}

def value(i):
    t, v = i["type"], i["value"]
    if t in ("int", "bigint"): return int(v)
    if t == "double": return float(v)
    return v

passed = failed = skipped = 0
for v in vectors:
    f = FN.get(v["function"])
    if not f: skipped += 1; continue
    inp = v["input"]["value"] if v["function"].startswith("from") else value(v["input"])
    opts = {OPT.get(k, k): x for k, x in (v.get("options") or {}).items()}
    try:
        got = f(inp, **opts) if not v["function"].startswith("from") else f(inp)
    except (ValueError, TypeError) as e:
        got = {"throws": "RangeError" if isinstance(e, ValueError) else "TypeError"}
    if v["function"] == "fromGole":
        got = "NaN" if got is None else float(got)
    want = {"throws": v["throws"]} if "throws" in v else v["expected"]
    if got == want: passed += 1
    else:
        failed += 1; print("FAIL", v["function"], v["input"], v.get("options"), "got", repr(got), "want", repr(want))
print(f"{passed} passed, {failed} failed, {skipped} skipped")
sys.exit(1 if failed else 0)
