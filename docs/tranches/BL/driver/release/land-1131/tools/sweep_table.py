#!/usr/bin/env python3
"""sweep_table.py <sweep json>...: for each engine, scheme and candidate press ink, the lowest
pressed-word reading over every cell where :active engaged, the cells under 4.5, and how many
reads did not engage :active."""
import json
import sys
from collections import defaultdict

# The drawn ink names the candidate (sweep.mjs wrote the read's ink over the candidate's
# name): each share draws one ink, the same in both engines.
NAMES = {
    "#fc9285": "red 30% toward the ink (row 8)", "#f9ab9f": "red 50%", "#f8b1a6": "red 55%",
    "#f7b7ad": "red 60%", "#f6bdb3": "red 65%", "#f5c3ba": "red 70%",
    "#1c1917": "the ink (row 8)", "#0d0b0a": "the ink 30% toward black", "#060505": "the ink 45% toward black",
    "#020202": "the ink 60% toward black", "#010100": "the ink 75% toward black", "#000000": "black",
}
rows = defaultdict(list)
idle = defaultdict(int)
for path in sys.argv[1:]:
    d = json.load(open(path))
    for r in d["results"]:
        if "error" in r or "drawn" not in r:
            continue
        key = (d["engine"], r["theme"], NAMES.get(r["ink"], r["ink"]))
        if not r.get("active"):
            idle[key] += 1
            continue
        rows[key].append((r["drawn"], f'{r["cell"]} {r["reading"]}', r["ink"]))

print("| engine | scheme | pressed ink | lowest | cells read | under 4.5 | not engaged |")
print("|---|---|---|---|---|---|---|")
for key in sorted(rows):
    vals = sorted(rows[key])
    low = vals[0]
    under = [v for v in vals if v[0] < 4.5]
    print(f"| {key[0]} | {key[1]} | {key[2]} | {low[0]} ({low[1]}) | {len(vals)} | {len(under)} | {idle[key]} |")
