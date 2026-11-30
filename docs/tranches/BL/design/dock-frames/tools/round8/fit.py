"""fit.py <base-tree> <cure-tree>: the scroll cascade's column variant, engine-free. Column c's build
plays the world curve over `entry 0%` to `range-end + stagger * c` of its entry. For each column, the
largest gap in progress from v11.1.1's build at any point of the entry, and the entry percent at
which the build stands at half, 0.9 and 0.995 of its travel (0.995 is where the build is seen to
land), for v11.1.1 (45 % + 6 % c), round 7's patch (57 % + 6 % c) and this round's (57 % + 7.6 % c).
The world spring per percent of entry, against v11.1.1's, is the column's factor."""
import os, sys


def stops(tree):
    import re
    css = open(os.path.join(tree, "src/styles/tokens/scheme-spring.css")).read()
    out = {}
    for name, body in re.findall(r"--spring-(\w+): linear\(([^)]*)\)", css):
        pts = []
        parts = [p.strip() for p in body.split(",")]
        for i, p in enumerate(parts):
            bits = p.split()
            x = float(bits[1].rstrip("%")) / 100 if len(bits) > 1 else (0.0 if i == 0 else 1.0)
            pts.append((x, float(bits[0])))
        out[name] = pts
    return out


def lin(pts, x):
    if x <= 0: return pts[0][1]
    if x >= 1: return pts[-1][1]
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        if x0 <= x <= x1:
            return y0 if x1 == x0 else y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return pts[-1][1]


def settle(tree):
    import re
    css = open(os.path.join(tree, "src/styles/tokens/scheme-spring.css")).read()
    return float(re.search(r"--spring-world-settle:\s*([\d.]+)s", css).group(1))


base, cure = stops(sys.argv[1])["world"], stops(sys.argv[2])["world"]
sb, sc = settle(sys.argv[1]), settle(sys.argv[2])
grid = [k / 100 for k in range(0, 12001)]  # entry percent, 0 to 120, in 0.01 steps
print(f"world settle: v11.1.1 {sb} s, this patch {sc} s, factor {sc / sb:.4f}")
print("| column | tree | range end | factor | largest gap | half at | 0.9 at | 0.995 at |")
print("| --- | --- | --- | --- | --- | --- | --- | --- |")
for c in range(0, 7):
    e0 = 45 + 6 * c
    ref = lambda p: lin(base, p / e0)
    for label, curve, end, s in (("v11.1.1", base, e0, sb), ("round 7 (57 % + 6 %)", cure, 57 + 6 * c, sc),
                                 ("this round (57 % + 7.6 %)", cure, 57 + 7.6 * c, sc)):
        g = lambda p: lin(curve, p / end)
        gap = max(abs(g(p) - ref(p)) for p in grid)
        at = lambda lv: next(p for p in grid if g(p) >= lv)
        factor = (s / end) / (sb / e0)
        print(f"| {c} | {label} | {end:.1f} % | {factor:.3f} | {gap:.4f} | {at(0.5):.2f} % | {at(0.9):.2f} % | {at(0.995):.2f} % |")
