#!/usr/bin/env python3
"""clocks.py: for each of the latch's legs, a cubic-bezier played over its clock at 60 Hz:
the frames it lasts and the largest share of its travel landed in one frame (P0a asks
at least five frames and no more than 2/5)."""
def bez(x1, y1, x2, y2):
    def at(t, a, b):
        return 3 * a * (1 - t) ** 2 * t + 3 * b * (1 - t) * t * t + t ** 3
    def y(x):
        lo, hi = 0.0, 1.0
        for _ in range(60):
            mid = (lo + hi) / 2
            if at(mid, x1, x2) < x: lo = mid
            else: hi = mid
        return at((lo + hi) / 2, y1, y2)
    return y
legs = [
    ("rise and fade in, 120 ms, --spring-present", (0.163, 0, 0.228, 0.905), 120),
    ("fade in, 200 ms, --spring-present", (0.163, 0, 0.228, 0.905), 200),
    ("out, 120 ms, --exit-curve", (0.3, 0.2, 0.7, 0.8), 120),
]
for name, c, ms in legs:
    f = bez(*c)
    step = 1000 / 60
    xs = [min(1.0, i * step / ms) for i in range(int(ms / step) + 2)]
    ys = [f(x) for x in xs]
    jump = max(b - a for a, b in zip(ys, ys[1:]))
    print(f"| {name} | {ms / step:.1f} frames | {jump:.3f} |")
