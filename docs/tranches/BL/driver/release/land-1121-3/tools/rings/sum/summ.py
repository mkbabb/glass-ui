# summ.py <reading.json> [cell]: one line per tree, ground and atom of the rings cell.
import json, sys
d = json.load(open(sys.argv[1]))
cell = sys.argv[2] if len(sys.argv) > 2 else "rings"
print(d["engine"], d.get("version"), d["scheme"], "forced" if d.get("forced") == "1" else "")
for tree, cells in d["trees"].items():
    c = cells.get(cell, {})
    if "error" in c: print(tree, "ERROR", c["error"]); continue
    for g, row in c.items():
        for a, r in row.items():
            if not r.get("found"):
                print(f"{tree:5} {g:5} {a:10} -- {r.get('how')}"); continue
            print(f"{tree:5} {g:5} {a:10} {r['how']:3} fv={str(r['fv'])[0]} {r['kind']:7} d={r['d']:<4} rad={r['rad']:<5} edge min/p5/med={r['edgeMin']}/{r['edgeP5']}/{r['edgeMed']} arc={r['arcMin']}/{r['arcMed']} sq={r['sq']} all={r['all']} | {r['os']} {r['ow']} {r['oo']} {r['oc'][:40]}")
