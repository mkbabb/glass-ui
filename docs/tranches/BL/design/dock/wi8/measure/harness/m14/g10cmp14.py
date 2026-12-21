# g10cmp14.py <chromium.json> <webkit.json>: MEASURE-14 part H.2 and H.4 (RU-390 as amended M13-8). Pairs each WebKit row
# of G-10's cells with the Chromium row of the same cell at equal t (`--dock-expand-t` within 0.005, both after the flip),
# and prints each painting layer whose computed value differs between the two at that t (numbers in a value compared
# within 0.002), with the count of rows compared. A layer that differs only by the engines' own serialisation is printed
# as it reads; S cures only a difference at equal t (RU-390).
import json, sys, re
c = json.load(open(sys.argv[1])); w = json.load(open(sys.argv[2]))
num = re.compile(r"-?\d+\.?\d*")
def same(a, b):
    if a == b: return True
    na, nb = num.findall(str(a)), num.findall(str(b))
    if len(na) != len(nb) or num.sub("#", str(a)) != num.sub("#", str(b)): return False
    return all(abs(float(x) - float(y)) <= 0.002 for x, y in zip(na, nb))
def flat(r):
    o = {"root.op": r["root"]["op"], "root.f": r["root"]["f"]}
    for k in ("plate", "before", "after"):
        for kk, v in r[k].items(): o[f"{k}.{kk}"] = v
    return o
for wc in w["cells"]:
    cc = next((x for x in c["cells"] if x["bd"] == wc["bd"] and x["act"] == wc["act"]), None)
    if not cc: continue
    ce = [(float(r["e"]), r) for r in cc["rows"] if r["e"] not in ("", None) and r["sinceFlip"] is not None]
    diffs = {}; n = 0
    for r in wc["rows"]:
        if r["e"] in ("", None) or r["sinceFlip"] is None: continue
        e = float(r["e"]); m = min(ce, key=lambda x: abs(x[0] - e), default=None)
        if not m or abs(m[0] - e) > 0.005: continue
        n += 1; fa, fb = flat(r), flat(m[1])
        for k in fa:
            if not same(fa[k], fb.get(k)): diffs.setdefault(k, []).append((round(e, 3), fa[k], fb.get(k)))
    print(f"{wc['bd']} {wc['act']}: {n} WebKit rows paired at equal t; layers differing: {len(diffs) or 'none'}")
    for k, v in diffs.items(): print(f"   {k}: {len(v)} rows, e.g. at t {v[0][0]}: WebKit {str(v[0][1])[:110]} | Chromium {str(v[0][2])[:110]}")
