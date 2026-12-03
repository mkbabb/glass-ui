# summary.py <probe log>... (the round-4 critic's, with the round-5 cell's fields added): each cell and target's passes, from the probes' JSON lines, with the timing fields.
import collections, json, re, sys
KEYS = ("msFromMove", "msFromFace", "msFromMoveStart", "msFromEnter", "openedMsAfterArrival", "openedMsAfterMove", "presses", "openAfterPress", "openOnSeat", "at250", "openWithNoMove", "openAfterSeatMove", "padPx", "padInDock", "seatMovedPx", "openedMsAfterMove", "msFromCross", "error")
for path in sys.argv[1:]:
    rows = []
    for line in open(path):
        m = re.search(r'(\{"cell".*\})\s*$', line)
        if m:
            rows.append(json.loads(m.group(1)))
    agg = collections.OrderedDict()
    for r in rows:
        agg.setdefault((r["cell"], r["target"]), []).append(r)
    print(f"== {path}")
    for (c, t), rs in agg.items():
        p = sum(1 for r in rs if r.get("pass"))
        extra = {k: [r.get(k) for r in rs] for k in KEYS if any(k in r for r in rs)}
        print(f"{c:14} {t:6} {p}/{len(rs)}  {extra}")
