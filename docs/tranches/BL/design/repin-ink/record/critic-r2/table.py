# table.py <engine>: base against cure, lowest line per cell (disabled rows apart).
import json, sys
eng = sys.argv[1]
def load(f):
    out = {}
    for l in open(f):
        d = json.loads(l)
        out[(d["cell"], d["scheme"], d["page"])] = d
    return out
b, c = load(f"ink/base-{eng}.jsonl"), load(f"ink/cure-{eng}.jsonl")
def f(d, k):
    v = d.get(k)
    return "  -  " if v is None else (f"*{v:.2f}" if v < 4.5 else f" {v:.2f}")
print(f"{eng}: cell scheme page plate | base desc label short name | cure desc label short name")
for k in b:
    x, y = b[k], c.get(k, {})
    if "error" in x or "error" in y: print(k, "ERROR", x.get("error"), y.get("error")); continue
    print(f"{k[0]:9} {k[1]:5} {k[2]:8} {str(y.get('plate')):5} |" + "".join(f(x, z) for z in ["desc", "label_", "shortcut", "name"]) + " |" + "".join(f(y, z) for z in ["desc", "label_", "shortcut", "name"]))
