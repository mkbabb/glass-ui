"""tally.py <probe json>...: per cell and target, passes over readings (error rows counted apart), and the range of
each timing field the cells record. The round-5 critic's summary of probe.mjs and probe-intent.mjs rows."""
import collections
import json
import sys

TIMES = ("msFromMove", "msFromFace", "msFromMoveStart", "openedMs", "openMs", "openedAfterMs", "pressMs", "msFromEnter", "msBeforeArrival", "msAfterArrival")
for path in sys.argv[1:]:
    rows = json.load(open(path))
    t = collections.OrderedDict()
    for r in rows:
        d = t.setdefault((r["cell"], r["target"]), {"pass": 0, "n": 0, "err": 0, "times": collections.defaultdict(list), "fails": []})
        if "error" in r:
            d["err"] += 1
            continue
        d["n"] += 1
        d["pass"] += bool(r.get("pass"))
        if not r.get("pass"):
            d["fails"].append(f'{r["scheme"]}/{r["motion"]}')
        for k in TIMES:
            if isinstance(r.get(k), (int, float)):
                d["times"][k].append(r[k])
    print(f"== {path.split('/')[-1]}")
    for (c, tg), d in t.items():
        times = "; ".join(f"{k} {min(v)} to {max(v)}" for k, v in d["times"].items())
        extra = f" err {d['err']}" if d["err"] else ""
        fails = f" (not: {', '.join(d['fails'])})" if d["fails"] and d["pass"] else ""
        print(f"{c:18} {tg:6} {d['pass']}/{d['n']}{extra}{fails}  {times}")
