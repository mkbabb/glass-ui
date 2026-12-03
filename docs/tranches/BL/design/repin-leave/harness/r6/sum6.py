# sum6.py (repin-leave round 6): reads probe6s.mjs's sub and ctxsub cells, cell by cell
# (-v) or as a tally by cell kind: green of all, and where focus ended.
import json, sys, os
from collections import defaultdict
verbose = "-v" in sys.argv
for p in [a for a in sys.argv[1:] if a != "-v"]:
    if not os.path.exists(p):
        continue
    print("==", p)
    tally = defaultdict(lambda: [0, 0, set()])
    for l in open(p):
        r = json.loads(l)
        kind = r["id"].rsplit("-", 1)[0]
        t = tally[kind]
        t[1] += 1
        if "error" in r or r.get("hung"):
            t[2].add("ERR")
            if verbose: print(r["id"], r["scheme"], r["motion"][:4], "ERR", str(r.get("error"))[:200])
            continue
        t[0] += bool(r["green"])
        t[2].add(f"{r['end']['focus']}/{r['end']['root']}/{'+'.join(r['end']['picks'])}")
        if verbose:
            print(f"{r['id']:24s} {r['scheme']:5s} {r['motion'][:4]} green={r['green']} open={r.get('open')} before={r['before']!r} end={r['end']} trace={r['trace'][:8]}")
    for k, (g, n, ends) in tally.items():
        print(f"  {k:16s} {g}/{n}  ends: {sorted(ends)}")
