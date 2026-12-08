# ranges.py <summary.txt>...: per tree and scene, the verdicts and the largest centring
# offset each scene's cells read (sum2.py's lines): `delta`, `firstDelta`, `endDelta`, the
# swipes' rests and the resize steps' offsets, in px. Used for ROOT.md's item cells.
import re
import sys
from collections import defaultdict

NUM = r"-?\d+(?:\.\d+)?"
out = defaultdict(lambda: {"v": defaultdict(int), "max": 0.0, "min": None})
for path in sys.argv[1:]:
    for line in open(path):
        m = re.match(r"^(\S+)\s+(\S+)\s+(GREEN|MISS|n/a)\s+(\S+)\s*(.*)$", line)
        if not m:
            continue
        tree, ctx, verdict, cell, rest = m.groups()
        scene = re.sub(r"-(cur\d+|\d+|open|closed|\d+-\d+)$", "", cell)
        key = (tree, scene)
        out[key]["v"][verdict] += 1
        vals = [abs(float(x)) for x in re.findall(r"(?:delta|firstDelta|endDelta) (" + NUM + ")", rest)]
        vals += [abs(float(x)) for x in re.findall(r"\d+:(" + NUM + r")(?=[ \]])", rest)]
        if vals:
            hi = max(vals)
            lo = min(vals)
            out[key]["max"] = max(out[key]["max"], hi)
            out[key]["min"] = lo if out[key]["min"] is None else min(out[key]["min"], lo)
for (tree, scene), d in sorted(out.items(), key=lambda kv: (kv[0][1], kv[0][0])):
    v = " ".join(f"{k} {n}" for k, n in sorted(d["v"].items()))
    print(f"{scene:10} {tree:6} {v:24} offsets {d['min']} to {d['max']}")
