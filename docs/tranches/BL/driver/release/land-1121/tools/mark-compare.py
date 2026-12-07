#!/usr/bin/env python3
"""mark-compare.py <engine>: the demo lane's press-mark cells on the assembled head against the lane's round-2
readings (r2: the cure; r2-stack: the cure over the other lanes; base). Each cell's summary fields match within
a tolerance (a step or share 0.02 or 15 %, a time 25 ms or 15 %, a count exactly); the head is reported as the
references it matches."""
import json, sys
e = sys.argv[1]
M = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site/readings/r2/mark/"
H = json.load(open(f"/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/readings/demo/mark-{e}.json"))
refs = {k: json.load(open(f"{M}{f}-{e}.json")) for k, f in (("base", "base"), ("cure", "r2"), ("stack", "r2-stack"))}
F = {"wStep": "s", "wShare": "s", "labelStep": "s", "nextStep": "s", "opStep": "s", "rings": "n", "maxMarks": "n", "openMs": "t", "closeMs": "t"}
def ok(k, a, b):
    if a is None or b is None: return a == b
    if F[k] == "n": return a == b
    if F[k] == "s": return abs(a - b) <= max(0.02, 0.15 * abs(b))
    return abs(a - b) <= max(25, 0.15 * abs(b))
tally = {}
for cell, h in H.items():
    m = [r for r, d in refs.items() if cell in d and all(ok(k, h.get(k), d[cell].get(k)) for k in F)]
    key = "+".join(m) or "none"
    tally[key] = tally.get(key, 0) + 1
    if "cure" not in m and "stack" not in m:
        print(f"{cell}: matches {key or 'none'}")
        for k in F:
            print(f"  {k}: head {h.get(k)} | " + " | ".join(f"{r} {d.get(cell, {}).get(k)}" for r, d in refs.items()))
print(f"{e}: {len(H)} cells; " + ", ".join(f"{k} {n}" for k, n in sorted(tally.items())))
