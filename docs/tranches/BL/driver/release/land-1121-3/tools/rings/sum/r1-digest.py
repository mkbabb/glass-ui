# r1-digest.py <reading.json>...: per tree and ground, the range of the ring's median arc ratio over the
# atoms, leaving out spectrum and timeline (their rings sit on the colour bar and the track), and those two
# atoms' own median arc.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"## {f.split('/')[-1]} {d['engine']} {d['scheme']}{' forced' if d.get('forced') == '1' else ''}")
    for tree, cells in d["trees"].items():
        c = cells.get("rings", {})
        if "error" in c: print(f"  {tree} ERROR {c['error'][:120]}"); continue
        for g, row in c.items():
            meds = {a: r["arcMed"] for a, r in row.items() if r.get("found") and r.get("arcMed") is not None}
            main = [v for a, v in meds.items() if a not in ("spectrum", "timeline")]
            miss = [a for a, r in row.items() if not r.get("found")]
            print(f"  {tree:5} {g:5} n={len(main)} arcMed {min(main):.2f}-{max(main):.2f}  spectrum {meds.get('spectrum')} timeline {meds.get('timeline')}  lowest {sorted(meds, key=meds.get)[:3]}{'  missing ' + ','.join(miss) if miss else ''}")
