# summary.py <json>: each witness cell's verdict, failing cells in full. Read-only.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["label"], d["version"], d["at"])
for k in ("tokens", "entrance", "running", "canvas", "cast", "origin", "player", "cold", "reduced"):
    cells = d.get(k) or []
    judged = [c for c in cells if not c.get("reading") and c.get("pass") is not None]
    print(f"  {k}: {sum(1 for c in judged if c.get('pass') is True)}/{len(judged)}")
    for c in cells:
        if c.get("pass") is False:
            s = {x: c[x] for x in c if x not in ("rows", "registers", "animations", "g5", "errors", "press", "release", "first", "rest")}
            if k == "tokens":
                s["rows"] = {n: (r.get("tf", "")[:28], r.get("over"), r.get("dur"), r.get("pass")) for n, r in c.get("rows", {}).items()}
            print("    FAIL", json.dumps(s)[:420])
sw = d.get("sweep")
if sw and sw.get("views"):
    for v in sw["views"]:
        print(f"  sweep {v['view']} {v['theme']}: {sw['pages']} pages, {v['shortLegs']} short, {v.get('g2Legs')} off G-2, {v['travelLegs']} travel, {v['longLegs']} long, {v['cutLegs']} cut")
