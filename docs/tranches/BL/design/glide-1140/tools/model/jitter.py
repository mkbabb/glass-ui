#!/usr/bin/env python3
"""jitter.py [runs]: the real-time `uneven` cell on a modelled clock. Frames come about 7.5 ms
apart with a normal jitter (sd 1.0 and 1.9 ms, at least 4 ms), as headless Chromium's do
here; values are written on frames 1 to 3 apart (2, 2, 1, 3, 2, 2, 2, 1, 3, 2), at 0.5 px a
60 Hz frame. Each glide starts at its frame's time. A hold is a frame that moves under
0.05 px, as the probe counts it. Prints, per rule, how many runs hold a frame."""
import os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim import Thumb, Rule, PX
import variants

def run(V, seed, reduced=False, mean=7.5, sd=1.9, cyc=(2, 2, 1, 3, 2, 2, 2, 1, 3, 2), dur=1200, px60=0.5):
    rnd = random.Random(seed)
    ts = [0.0]
    while ts[-1] < dur:
        ts.append(ts[-1] + max(4.0, rnd.gauss(mean, sd)))
    speed = px60 / (1000 / 60)
    th = Thumb(20 * PX); R = Rule(V, reduced)
    xs = []; ci = 0; nxt = 0; wt = []
    for k, t in enumerate(ts):
        if k == nxt:
            kind, ms, e = R.write(th, t + rnd.uniform(0.1, 1.5))
            th.go(t, 20 * PX + speed * t, ms, e)
            wt.append(t)
            nxt = k + cyc[ci % len(cyc)]; ci += 1
        xs.append((t, th.pos(t)))
    D = 100 if reduced else 200
    st = [xs[i][1] - xs[i - 1][1] for i in range(1, len(xs)) if D + 100 <= xs[i][0] <= wt[-1]]
    return sum(1 for s in st if abs(s) < 0.05)

if __name__ == "__main__":
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 300
    for name in ("JS", "MEAN", "B2"):
        V = getattr(variants, name)
        for sd in (1.0, 1.9):
            for red in (False, True):
                h = [run(V, seed, red, sd=sd) for seed in range(n)]
                print(f"{name:5s} sd {sd} {'reduced' if red else '       '} runs with a hold: {sum(1 for x in h if x)}/{n}")
