# sum-pr.py <readings.json>: one line per cell, pr-base | pr-r3 | pr-r4, for the phone-register
# round 4 reread (the shared row's grid, the title and first body line, the ✕'s press, and a
# scroller's controls under the ✕).
import json, sys
d = json.load(open(sys.argv[1]))
labels = d["labels"]
keys = list(d["cells"][labels[0]].keys())
def brief(c):
    if c is None: return "-"
    if "error" in c: return "ERR " + c["error"][:60]
    if "atRest" in c:
        a, s = c["atRest"], c["scrolled"]
        return f"rows {a['rows']}; scroller {a['scroller']} top {a['scrollerTop']}; under ✕ rest {len(a['controlsUnderClose'])} scrolled {[h['row'] for h in s['controlsUnderClose']]}"
    if "headRow" in c or "clearGapToClose" in c:
        return json.dumps(c)[:160]
    out = [f"rows {c.get('rows')}"]
    for k in ("titleMidToCloseMid", "firstTop", "headerPadEnd", "closeTakesItsPress", "dropped"):
        if k in c and c[k] is not None: out.append(f"{k} {c[k]}")
    return "; ".join(out)
print("engine", d["engine"], d.get("version"))
for k in keys:
    print(k)
    for l in labels:
        print(f"   {l:8} {brief(d['cells'][l].get(k))}")
