# grid.py <reading.json>: per atom, the ring's lowest centreline contrast (edge or arc,
# whichever is lower) on each ground, base / cure; "sq" when a square corner changed.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"), d["scheme"], "forced" if d.get("forced") == "1" else "")
trees = list(d["trees"])
def low(r):
    if not r.get("found"): return "--"
    v = [x for x in (r.get("edgeMin"), r.get("arcMin")) if x is not None]
    s = f"{min(v):.2f}" if v else "?"
    if r.get("sq") and r["sq"] > 1.5: s += "sq"
    if not r.get("fv"): s += "!fv"
    return s
rings = {t: d["trees"][t].get("rings", {}) for t in trees}
grounds = ["page", "card", "tint", "sheet"]
atoms = list(next(iter(rings.values())).get("page", {}).keys())
print(f"{'atom':11}" + "".join(f"{g:>16}" for g in grounds))
for a in atoms:
    row = f"{a:11}"
    for g in grounds:
        row += f"{' / '.join(low(rings[t].get(g, {}).get(a, {})) for t in trees):>16}"
    print(row)
