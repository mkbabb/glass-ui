"""lfclass.py <log.jsonl>...: per log, how many leave-finished cells land 1, 2 or 3 frames
after the last painted frame, how many with motion off, and the range of lf times."""
import json, sys
for p in sys.argv[1:]:
    c = {}
    for l in open(p):
        r = json.loads(l)
        if r.get("error") or r.get("lfAt") is None: continue
        d = r.get("lfFrameMinusLast")
        k = f"d{d}" if d is not None else "off"
        lo, hi, n = c.get(k, (1e9, -1, 0))
        c[k] = (min(lo, r["lfAt"]), max(hi, r["lfAt"]), n + 1)
    print(p.split("/")[-1], {k: f"{n} ({lo}-{hi} ms)" for k, (lo, hi, n) in sorted(c.items())})
