# sum.py <critic3.json>: one line per cell. A move, key or press cell under Reduce Motion is GREEN
# when no frame carries more than half the travel, the run moves at all, and the target seat ends
# within 1 px of the port's centre; a noclock cell is GREEN on one warning and no second.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"])
for key, rows in d["cells"].items():
    ctx, scene = key.split("|")
    reduce = ctx.endswith("reduce")
    for r in rows:
        if "na" in r or r.get("cell") == "error" or r.get("cell", "").endswith("errors"):
            print(f"{ctx:24} {r.get('tree'):8} {r.get('cell')}: {r.get('na') or r.get('error') or r.get('errors')}")
            continue
        end = r.get("endDelta")
        if scene == "noclock":
            ok = r["warns"] == (1 if r["tree"] == "r3" else 0)
            v = "GREEN" if r["tree"] == "r3" and r["warns"] == 1 else "MISS"
        else:
            share = r.get("bigShare")
            v = "GREEN" if (end is not None and abs(end) <= 1 and r["travel"] > 0.5 and (not reduce or (share is not None and share <= 0.5))) else "MISS"
        extra = f" pressed {r['pressed']} cut {r['cutBy']} cur {r['cur']}" if scene == "press" else ""
        print(f"{ctx:24} {r['tree']:8} {r['cell']:15} {v:5} end {end} travel {r['travel']} big {r['bigStep']} ({r.get('bigShare')}) frames {r['moving']} {r['ms']} ms warns {r['warns']} records {r.get('records')} snap '{r.get('snap')}'{extra}")
