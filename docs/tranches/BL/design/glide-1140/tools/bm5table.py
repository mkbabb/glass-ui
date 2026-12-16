#!/usr/bin/env python3
"""bm5table.py <readings/bm5-<engine>.json>: BM-5's own cells as markdown, green of runs
by state (each cell's widths, themes and, where its row moves, Reduce Motion), and every
red row with its reading."""
import json, sys
from collections import defaultdict

for path in sys.argv[1:]:
    rows = json.load(open(path))
    eng = rows[0]["engine"]
    order = ["bm5stack", "bm5cure", "bm5shape", "bm5cure2", "bm5shape2", "bm5cure3", "bm5shape3", "bm5cure4", "bm5shape4"]
    states = [s for s in order if any(r["state"] == s for r in rows)]
    cnt = defaultdict(lambda: [0, 0])
    cells = []
    for r in rows:
        if r["cell"] not in cells:
            cells.append(r["cell"])
        c = cnt[(r["cell"], r["state"])]
        c[1] += 1
        c[0] += 1 if r["pass"] else 0
    print(f"\n#### BM-5's cells in {eng}: green of runs\n")
    print("| Cell | " + " | ".join(s.replace("bm5", "") for s in states) + " |")
    print("|---|" + "---|" * len(states))
    for c in cells:
        print(f"| {c} | " + " | ".join(f"{cnt[(c, s)][0]}/{cnt[(c, s)][1]}" for s in states) + " |")
    tot = {s: [sum(cnt[(c, s)][0] for c in cells), sum(cnt[(c, s)][1] for c in cells)] for s in states}
    print("| all | " + " | ".join(f"{tot[s][0]}/{tot[s][1]}" for s in states) + " |")
    reds = [r for r in rows if not r["pass"]]
    errs = [r for r in rows if r.get("errors")]
    print(f"\n{len(reds)} red rows; {len(errs)} rows with page errors.")
    for r in reds:
        print(f"- RED {r['cell']} {r['state']} {r['theme']} {r.get('width')}{' reduced' if r.get('reduced') else ''}: {json.dumps(r.get('reading') or r.get('error'))[:400]}")
