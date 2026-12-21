# latch-compare.py <a.json> <b.json>: the latch witness's verdicts in two readings, cell by
# cell and scheme by scheme: the counts green, red and without a verdict in each, and every
# verdict that differs.
import json, sys
def verdicts(path):
    d = json.load(open(path))
    out = {}
    for c, v in d["cells"].items():
        if isinstance(v, dict) and "ok" in v:
            out[c] = v["ok"]
        elif isinstance(v, dict):
            for k, x in v.items():
                out[f"{c}/{k}"] = x.get("ok") if isinstance(x, dict) else None
    return d.get("browser"), out
for p in sys.argv[1:3]:
    b, v = verdicts(p)
    print(p.split("/")[-1], b, "green", sum(1 for x in v.values() if x is True), "red", sum(1 for x in v.values() if x is False), "none", sum(1 for x in v.values() if x is None))
_, a = verdicts(sys.argv[1]); _, b = verdicts(sys.argv[2])
diff = [(k, a.get(k), b.get(k)) for k in sorted(set(a) | set(b)) if a.get(k) != b.get(k)]
print("differ:", diff or "none")
