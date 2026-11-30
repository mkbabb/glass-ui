"""curves.py <base> <cure> <row> <ms>...: the row's linear() curve from each tree's tokens,
played over each length, stepped at 1 ms: the largest change in 16.7 ms, the times to half
and to 0.9, and the largest gap between the two trees' paths over that length."""
import re, sys
def curve(tree, row):
    t = open(f"{tree}/src/styles/tokens/scheme-spring.css").read()
    m = re.search(r"--spring-%s:\s*linear\(([^)]*)\);" % row, t)
    pts = []
    parts = [p.strip() for p in m.group(1).split(",")]
    for i, p in enumerate(parts):
        bits = p.split()
        y = float(bits[0]); x = float(bits[1].rstrip("%")) / 100 if len(bits) > 1 else (0.0 if i == 0 else 1.0)
        pts.append((x, y))
    return pts
def at(pts, x):
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        if x <= x1:
            return y0 if x1 == x0 else y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return pts[-1][1]
def stats(pts, ms):
    v = [at(pts, min(1, t / ms)) for t in range(0, int(ms) + 40)]
    step = max(abs(v[min(len(v)-1, t + 17)] - v[t]) for t in range(len(v)))
    half = next(t for t, y in enumerate(v) if y >= 0.5); n9 = next(t for t, y in enumerate(v) if y >= 0.9)
    return v, step, half, n9
base, cure, row = sys.argv[1], sys.argv[2], sys.argv[3]
b, c = curve(base, row), curve(cure, row)
print(f"| {row} over | v11.1.1: in 16.7 ms; half; 0.9 | cure: in 16.7 ms; half; 0.9 | gap |")
print("| --- | --- | --- | --- |")
for ms in map(float, sys.argv[4:]):
    vb, sb, hb, nb = stats(b, ms); vc, sc, hc, nc = stats(c, ms)
    gap = max(abs(x - y) for x, y in zip(vb, vc))
    print(f"| {ms:.0f} ms | {sb:.3f}; {hb}; {nb} ms | {sc:.3f}; {hc}; {nc} ms | {gap:.3f} |")
