# Summarize the critic's round-2 HA witness readings: per cell, the scheme drawn, the frames
# between 0.02 and 0.98 and the largest one-frame step, open and close, and the first frames.
import json, sys
for path in sys.argv[1:]:
    print("==", path.rsplit("/", 1)[-1])
    d = json.load(open(path))
    for k, v in d.items():
        o = [r[0] for r in v["opened"]]; c = [r[0] for r in v["closed"]]; t = [r[1] for r in v["opened"]]
        bt = lambda a: sum(1 for x in a if 0.02 < x < 0.98)
        st = lambda a: max([0] + [abs(max(a[i + 1], 0) - max(a[i], 0)) for i in range(len(a) - 1)])
        print(f"  {k:40s} {v['drawn']:5s} open {bt(o):2d} {st(o):.2f} close {bt(c):2d} {st(c):.2f} | open {' '.join(map(str, o[:8]))} | top {' '.join(map(str, t[:6]))}")
