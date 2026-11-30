"""fit.py <base-tree> <cure-tree>: for each line that plays a glass spring curve over a length
that is not its own clock, how far each of the two cures stays from the line's look on v11.1.1.
Engine-free. The v11.1.1 look is that tree's curve over that tree's length. The cures:
  own   the row's curve on this patch over its own clock (the curve whole, at its new length);
  <ease> each of glass's bezier tokens over the line's v11.1.1 length.
For each: the largest and the mean gap from the v11.1.1 curve at any moment (progress, 0 to 1), the largest
change within any 16.7 ms, and the times to half and to nine tenths of the travel."""
import re, sys, os

def stops(tree):
    css = open(os.path.join(tree, "src/styles/tokens/scheme-spring.css")).read()
    out = {}
    for name, body in re.findall(r"--spring-(\w+): linear\(([^)]*)\)", css):
        parts = [p.strip() for p in body.split(",")]
        pts = []
        for i, p in enumerate(parts):
            bits = p.split()
            y = float(bits[0])
            x = float(bits[1].rstrip("%")) / 100 if len(bits) > 1 else (0.0 if i == 0 else 1.0)
            pts.append((x, y))
        out[name] = pts
    return out

def lin(pts, x):
    if x <= 0: return pts[0][1]
    if x >= 1: return pts[-1][1]
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        if x0 <= x <= x1:
            return y0 if x1 == x0 else y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return pts[-1][1]

def bez(p1x, p1y, p2x, p2y):
    def f(x):
        if x <= 0: return 0.0
        if x >= 1: return 1.0
        lo, hi = 0.0, 1.0
        for _ in range(60):
            t = (lo + hi) / 2
            bx = 3 * (1 - t) ** 2 * t * p1x + 3 * (1 - t) * t * t * p2x + t ** 3
            if bx < x: lo = t
            else: hi = t
        t = (lo + hi) / 2
        return 3 * (1 - t) ** 2 * t * p1y + 3 * (1 - t) * t * t * p2y + t ** 3
    return f

EASES = {
    "--ease-standard": bez(0.4, 0, 0.2, 1),
    "--ease-out": bez(0, 0, 0.2, 1),
    "--ease-out-expo": bez(0.16, 1, 0.3, 1),
    "--ease-apple": bez(0.25, 0.1, 0.25, 1),
    "--exit-curve": bez(0.3, 0.2, 0.7, 0.8),
}
OWN_C = {"press": 280, "present": 330, "dock": 430, "panel": 670, "bloom": 580, "world": 720}

def curve(f, length):
    return lambda t: f(min(1.0, t / length)) if length > 0 else 1.0

def metrics(g, ref, span):
    grid = [k * 0.5 for k in range(int(span * 2) + 80)]
    gap = max(abs(g(t) - ref(t)) for t in grid)
    mean = sum(abs(g(t) - ref(t)) for t in grid) / len(grid)
    win = max(g(t + 16.7) - g(t) for t in grid)
    def when(level):
        for t in grid:
            if g(t) >= level: return t
    return gap, mean, win, when(0.5), when(0.9)

def main():
    base, cure = stops(sys.argv[1]), stops(sys.argv[2])
    lines = [
        # (where, row, v11.1.1 length ms, length on the patch as round 6 left it)
        ("glass sortable-list/styles.css:226, the ghost's landing fade", "press", 120, 120),
        ("glass scroll-tokens.css:72/:81, the .gl-list-item default", "present", 300, 300),
        ("glass deck/styles/turn.css:176, the flat push", "world", 450, 450),
        # The cascade's length is a scroll range, read as 1000 units for 45 % of the entry; its own-clock
        # analog is the range scaled by the world clock's growth, 57 % (1267 units).
        ("glass scroll-choreography.css:113, the cascade (a scroll range, as 1000 units)", "world", 1000, 1000, 1000 * 57 / 45),
    ]
    if len(sys.argv) > 3 and sys.argv[3] == "sites":
        lines = [
            ("fourier, five press lines over --duration-control", "press", 120, 120),
            ("fourier AppDock.vue:846, the dock curve over --duration-slow", "dock", 450, 450),
            ("atlas VizPlate.css:65-66, the present curve over --duration-normal", "present", 300, 300),
            ("keyframes SequenceTarget.css:192, the panel curve over --duration-fast", "panel", 200, 200),
            ("Home Assistant, the present curve over --l-motion-show (0.2 s)", "present", 200, 200),
            ("value.js overture.css:160, the dock curve over the panel clock", "dock", 450, 670),
            ("value.js overture.css:192, the present curve over the panel clock", "present", 450, 670),
            ("value.js ColorPicker.vue:589, the press curve over the present clock", "press", 200, 330),
        ]
    print("| line | row | cure | length (ms) | largest gap from v11.1.1 | mean gap | largest change in 16.7 ms | half at (ms) | 0.9 at (ms) |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
    for where, row, L0, L1, *own in lines:
        ref = curve(lambda x, r=row: lin(base[r], x), L0)
        LO = own[0] if own else OWN_C[row]
        span = max(L0, LO) + 50
        rows = [("v11.1.1", ref, L0), ("as round 6 left it", curve(lambda x, r=row: lin(cure[r], x), L1), L1),
                ("own clock", curve(lambda x, r=row: lin(cure[r], x), LO), round(LO))]
        rows += [(name, curve(f, L0), L0) for name, f in EASES.items()]
        for label, g, L in rows:
            gap, mean, win, half, ninety = metrics(g, ref, span)
            print(f"| {where} | {row} | {label} | {L} | {gap:.3f} | {mean:.3f} | {win:.3f} | {half} | {ninety} |")

main()
