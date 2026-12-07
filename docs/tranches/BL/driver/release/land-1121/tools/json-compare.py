# json-compare.py <head.json> <head tree> <ref.json:base tree:cure tree>...: a lane's cells on the assembled
# head against the lane's own base and cure readings (cells[cell][tree]). Each cell's record is flattened to its
# leaves; a list longer than eight items reads as its length and its numbers' least and greatest. A number
# matches within 2 or 5 % of the reference. Per cell: leaves as the cure, as the base only, and as neither; then
# each leaf that reads otherwise than the cure. Later references win; a reference whose scheme or motion
# differs from the head's is skipped.
import json, sys
head_path, head_tree, *refs = sys.argv[1:]
H = json.load(open(head_path))
def flat(v, p=""):
    if isinstance(v, dict):
        out = {}
        for k, x in v.items(): out.update(flat(x, f"{p}.{k}" if p else k))
        return out
    if isinstance(v, list):
        if len(v) > 8:
            nums = [x for x in json.dumps(v).replace("[", ",").replace("]", ",").split(",") if x.strip().lstrip("-").replace(".", "", 1).isdigit()]
            ns = [float(x) for x in nums]
            return {f"{p}[len]": len(v), f"{p}[min]": min(ns) if ns else None, f"{p}[max]": max(ns) if ns else None}
        out = {}
        for i, x in enumerate(v): out.update(flat(x, f"{p}[{i}]"))
        return out
    return {p: v}
def same(a, b):
    if isinstance(a, (int, float)) and isinstance(b, (int, float)) and not isinstance(a, bool) and not isinstance(b, bool):
        return abs(a - b) <= max(2, 0.05 * abs(b))
    return a == b
ref = {}
for spec in refs:
    path, bt, ct = spec.split(":")
    d = json.load(open(path))
    if any(d.get(k) is not None and H.get(k) is not None and d.get(k) != H.get(k) for k in ("scheme", "motion")): continue
    for cell, byt in d["cells"].items():
        if not isinstance(byt, dict) or ct not in byt: continue
        ref[cell] = (byt.get(bt) if bt else None, byt[ct], path.rsplit("readings/", 1)[-1])
for cell, byt in H["cells"].items():
    h = byt.get(head_tree) if isinstance(byt, dict) else None
    if cell not in ref:
        print(f"{cell}: no reference"); continue
    b, c, src = ref[cell]
    if h is None or (isinstance(h, dict) and "error" in h and len(h) <= 2):
        print(f"{cell}: head error {json.dumps(h)[:200]}"); continue
    fh, fc, fb = flat(h), flat(c), flat(b) if b is not None else {}
    n = {"cure": 0, "base": 0, "neither": 0}; odd = []
    for k in sorted(set(fh) | set(fc)):
        hv, cv, bv = fh.get(k), fc.get(k), fb.get(k)
        if same(hv, cv): n["cure"] += 1
        elif k in fb and same(hv, bv): n["base"] += 1; odd.append(f"    {k}: head {hv} | cure {cv} | base {bv} (as base)")
        else: n["neither"] += 1; odd.append(f"    {k}: head {hv} | cure {cv} | base {bv}")
    print(f"{cell} ({src}): as cure {n['cure']}, as base {n['base']}, neither {n['neither']}")
    for o in odd[:25]: print(o)
    if len(odd) > 25: print(f"    ... {len(odd) - 25} more")
