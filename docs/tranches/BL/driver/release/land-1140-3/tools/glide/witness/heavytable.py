# heavytable.py <json>...: the heavy cell's readings as one line a row: the first fresh
# frame's share of the travel, the frames between, the landing time after the write, and
# how far the timeline's time lay behind the clock once the write's flush had run.
import json, sys
for p in sys.argv[1:]:
    print(f"== {p.rsplit('/', 1)[-1]}")
    for r in json.load(open(p)):
        if "error" in r:
            print("ERROR", r["fx"], r["state"], r["error"][:120]); continue
        print(f"{'GREEN' if r['pass'] else 'RED  '} {r['fx']:16} {r['state']:9} {r['theme']:5} {'RM' if r['reduced'] else '  '}"
              f" first={r['firstFreshShare']:<5} between={r['betweenFresh']:<3} landed={r['landedAfterWriteMs']}"
              f" stale={r['timelineBehindClockMs']} errs={len(r['errors'])}")
