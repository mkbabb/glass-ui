# sheets-compare.py <engine>: the sheets lane's off, offopen, armed and wheel cells on the assembled head (label
# head) against its round-2 readings (labels rel, the base, and cure, or the row's own label where cure was not read), record by record (group, name, and the
# off/open/dark keys a record carries). Leaves compare as json-compare.py's do; marks' times are left out.
import json, sys
sys.path.insert(0, "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/tools")
e = sys.argv[1]
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/readings/r2/"
H = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/readings/sheets/"
pre = "c" if e == "chromium" else "w"
ref, head = {}, {}
key = lambda r: (r["group"], r["name"], r.get("off"), r.get("dark"), r.get("touch"), r.get("w"))
for f in ["off", "offopen", "armed", "wheel"]:
    try: d = json.load(open(f"{L}{pre}-{f}.json"))
    except FileNotFoundError: continue
    for r in d: ref.setdefault(r["label"], {})[key(r)] = r
for f in ["off", "armed", "wheel"]:
    for r in json.load(open(f"{H}{e}-{f}.json")): head[key(r)] = r
def flat(v, p=""):
    if isinstance(v, dict):
        o = {}
        for k, x in v.items():
            if k in ("marks", "t", "label", "engine"): continue
            o.update(flat(x, f"{p}.{k}" if p else k))
        return o
    if isinstance(v, list):
        if len(v) > 8: return {f"{p}[len]": len(v)}
        o = {}
        for i, x in enumerate(v): o.update(flat(x, f"{p}[{i}]"))
        return o
    return {p: v}
def same(a, b):
    if isinstance(a, (int, float)) and isinstance(b, (int, float)) and not isinstance(a, bool): return abs(a - b) <= max(2, 0.05 * abs(b))
    return a == b
for k, h in head.items():
    c = next((ref[l][k] for l in ("cure", "offscrim", "armed", "wheel") if k in ref.get(l, {})), None)
    b = ref.get("rel", {}).get(k)
    if c is None: print(f"{k}: no cure reference"); continue
    fh, fc, fb = flat(h), flat(c), flat(b) if b else {}
    odd = [f"    {x}: head {fh.get(x)} | cure {fc.get(x)} | base {fb.get(x)}" for x in sorted(set(fh) | set(fc)) if not same(fh.get(x), fc.get(x))]
    print(f"{k}: {'as cure' if not odd else f'{len(odd)} leaves differ'}")
    for o in odd[:12]: print(o)
