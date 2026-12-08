# r2-summary.py <readings/r2> <engine>: the flip reads and the critic's shadow-bare reads, summarized.
import json, sys, os
O, eng = sys.argv[1], sys.argv[2]
for st in ["base", "r1", "fix"]:
    f = f"{O}/{eng}-{st}-flip-read.json"
    if not os.path.exists(f): continue
    j = json.load(open(f))
    print(f"== {eng} {st} flip (frame 1, lowest, frames under 2:1 and 3:1, rest; the witness's ground | the critic's)")
    for k, v in j.items():
        def s(c): return f"{c[0]:.2f} {min(c):.2f} {sum(x<2 for x in c)} {sum(x<3 for x in c)} {c[-1]:.2f}"
        lag = sum(1 for a, b in zip(v["line"], v["resting"]) if a < b - 0.05)
        print(f"  {k:30s} {s(v['line'])} | {s(v['plain'])} | frames under the resting ink {lag}")
f = f"{O}/{eng}-fix-critic-shadow-bare.json"
if os.path.exists(f):
    j = json.load(open(f))
    print(f"== {eng} fix: the critic's shadow-bare witness (between, largest step; open | close)")
    for k, v in j.items():
        for how, c in v.items():
            print(f"  {k:28s} {how:12s} open {c['open']['between']:2d} {c['open']['largestStep']:.2f} | close {c['close']['between']:2d} {c['close']['largestStep']:.2f} | {c['scheme']['colorScheme']} {c['errors']}")
