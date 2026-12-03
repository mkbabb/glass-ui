# cure-summary.py <probe.mjs log>...: the build seat's round 5. Each witness cell and tree's passes, with its timings and
# where the last click landed.
import collections, json, re, sys
KEYS = ("openedMsAfterArrival", "openedMsAfterMove", "openedMsAfterFace", "inToSwitchMs", "premise", "foldedOnSwitch", "acted", "flips", "error")
for path in sys.argv[1:]:
    rows = [json.loads(m.group(1)) for l in open(path) for m in [re.search(r'(\{"cell".*\})\s*$', l)] if m]
    agg = collections.OrderedDict()
    for r in rows:
        agg.setdefault((r["cell"], r["target"]), []).append(r)
    print(f"== {path}")
    for (c, t), rs in agg.items():
        p = sum(1 for r in rs if r.get("pass"))
        ex = {k: [r.get(k) for r in rs] for k in KEYS if any(k in r for r in rs)}
        on = [(r.get("clicks") or [{}])[-1].get("on") if r.get("clicks") else None for r in rs]
        print(f"{c:10} {t:6} {p}/{len(rs)} {ex}" + (f" clickOn={on}" if any(on) else ""))
