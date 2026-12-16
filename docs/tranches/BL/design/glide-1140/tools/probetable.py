#!/usr/bin/env python3
"""probetable.py <readings/r3-probe-<engine>*.json>...: the real-time cells as markdown,
green of runs by cell and fixture for each state, the frame clock, and every red row's
reading (holds with the frames either side)."""
import json, sys
from collections import defaultdict

rows = [r for p in sys.argv[1:] for r in json.load(open(p))]
eng = rows[0]["engine"]
states = [s for s in ["stack", "cure2", "cure3", "cure4", "shape4"] if any(r["state"] == s for r in rows)]
cnt = defaultdict(lambda: [0, 0])
keys = []
for r in rows:
    k = (r["cell"], r["fx"])
    if k not in keys:
        keys.append(k)
    c = cnt[(k, r["state"])]
    c[0] += 1 if r["pass"] else 0
    c[1] += 1
print(f"#### Real-time cells in {eng}: green of runs (light and dark, Reduce Motion on and off, repeats)\n")
print("| Cell | fixture | " + " | ".join(states) + " |")
print("|---|---|" + "---|" * len(states))
for k in keys:
    print(f"| {k[0]} | {k[1]} | " + " | ".join("%d/%d" % tuple(cnt[(k, s)]) for s in states) + " |")
clocks = [r["clock"] for r in rows if "clock" in r]
if clocks:
    fm = [c["frameMs"] for c in clocks]
    sd = [c["frameSdMs"] for c in clocks]
    print(f"\nFrame clock over {len(clocks)} runs: mean frame {min(fm)} to {max(fm)} ms, sd {min(sd)} to {max(sd)} ms. Renderer: {rows[0].get('renderer')}.")
print("\nLane rows that read red:\n")
for r in rows:
    if r["state"] != "stack" and not r["pass"]:
        keep = {k: r[k] for k in ("holds", "read", "maxStep", "minStep", "holdsAt", "clock", "between", "landedAt", "errors") if k in r}
        print(f"- {r['cell']} {r['fx']} {r['state']} {r['theme']} reduced={r['reduced']} #{r['rep']}: {json.dumps(keep)}")
s = [r for r in rows if r["state"] != "stack" and r["cell"] in ("stream20", "display", "uneven", "resume", "accel")]
for cell in ("stream20", "display", "uneven", "resume", "accel"):
    c = [r for r in s if r["cell"] == cell]
    if c:
        if "worst" in c[0]:
            print(f"\n{cell} on the lane, {len(c)} runs: holds {sum(r['holds'] for r in c)}; largest step over the frame's own advance {min(r['worst']['r'] for r in c)} to {max(r['worst']['r'] for r in c)}")
        else:
            print(f"\n{cell} on the lane, {len(c)} runs: holds {sum(r['holds'] for r in c)} over {sum(r['read'] for r in c)} frames read; largest step {max(r['maxStep'] for r in c)} px, smallest {min(r['minStep'] for r in c)} px" + (f"; own advance {min(r['ownAdvance'] for r in c)} to {max(r['ownAdvance'] for r in c)} px" if 'ownAdvance' in c[0] else ""))
st = [r for r in rows if r["state"] == "stack" and "worst" in r]
for cell in ("resume", "accel"):
    c = [r for r in st if r["cell"] == cell]
    if c:
        print(f"\n{cell} on the stack, {len(c)} runs: holds {sum(r['holds'] for r in c)}; largest step over the frame's own advance {min(r['worst']['r'] for r in c)} to {max(r['worst']['r'] for r in c)}")
