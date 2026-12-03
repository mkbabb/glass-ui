"""sum7w.py <log.jsonl>...: probe7w's `wait` cells, a tally per surface: green (atlas's route wait
resolves after the surface's last painted frame), how it resolved (the event, the 400 ms cap, or
`none`: no leaving element matched), when, the last painted frame, and the leave's frames that
carried `data-leave-key`."""
import json, sys
from collections import defaultdict
for f in sys.argv[1:]:
    t = defaultdict(list)
    for l in open(f):
        r = json.loads(l)
        t[r["id"]].append(r)
    print("==", f)
    for k, v in t.items():
        ok = [r for r in v if "error" not in r]
        g = sum(1 for r in ok if r["green"])
        if not ok:
            print(f"  {k:12s} 0/{len(v)} unread"); continue
        w = [r["wait"]["at"] for r in ok]; lp = [r["lastPaintedAt"] for r in ok if r["lastPaintedAt"] is not None]
        print(f"  {k:12s} {g}/{len(v)} by {sorted(set(r['wait']['why'] for r in ok))} at {min(w)}-{max(w)} ms; last painted {min(lp)}-{max(lp)} ms; keyed {sum(r['keyedFrames'] for r in ok)}/{sum(r['leaveFrames'] for r in ok)} frames")
