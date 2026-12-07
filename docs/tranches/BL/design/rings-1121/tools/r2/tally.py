# tally.py <reading.json>...: per tree and scheme, the rings that tween both ways (two or more
# frames between rest and full on focus and on blur) and the ones that cut.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    tag = f"{d['engine']} {'reduced' if d['reduced']=='1' else 'motion'}"
    for k, c in d["cells"].items():
        if "rings" not in c: continue
        rs = dict(c["rings"]); rs["dialog-close"] = c["dialogClose"]
        tw = [n for n, r in rs.items() if r.get("found") and r["midsOn"] >= 2 and r["midsOff"] >= 2]
        cut = [n for n, r in rs.items() if not (r.get("found") and r["midsOn"] >= 2 and r["midsOff"] >= 2)]
        print(f"{tag:16} {k:11} tween {len(tw):2}/{len(rs)}  cut: {', '.join(cut) if cut else '-'}")
