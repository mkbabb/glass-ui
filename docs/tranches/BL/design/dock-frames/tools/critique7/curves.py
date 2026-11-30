"""curves.py <base-tree> <cure-tree>: a glass spring curve played on a clock that is not its own.
Reads each tree's --spring-<row> linear() stops from src/styles/tokens/scheme-spring.css and steps
each pairing below at 60 Hz (16.67 ms frames from the transition's start): the progress in the
first two frames, the largest change in one frame, and the time to reach half and nine tenths of
the travel. Engine-free: a CSS linear() easing is piecewise linear between its stops."""
import re, sys, os

def stops(tree):
    css = open(os.path.join(tree, "src/styles/tokens/scheme-spring.css")).read()
    out = {}
    for name, body in re.findall(r"--spring-(\w+): linear\(([^)]*)\)", css):
        pts = []
        parts = [p.strip() for p in body.split(",")]
        n = len(parts)
        for i, p in enumerate(parts):
            bits = p.split()
            y = float(bits[0])
            x = float(bits[1].rstrip("%")) / 100 if len(bits) > 1 else (0.0 if i == 0 else 1.0)
            pts.append((x, y))
        out[name] = pts
    return out

def ease(pts, x):
    if x <= 0: return pts[0][1]
    if x >= 1: return pts[-1][1]
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        if x0 <= x <= x1:
            return y0 if x1 == x0 else y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return pts[-1][1]

def read(pts, dur_ms, frame=1000 / 60):
    ys, t = [0.0], 0.0
    while t < dur_ms:
        t += frame
        ys.append(ease(pts, min(1.0, t / dur_ms)))
    steps = [b - a for a, b in zip(ys, ys[1:])]
    # the largest change within any 16.7 ms, read on a 0.5 ms grid (the house's per-frame bound)
    grid = [ease(pts, min(1.0, (k * 0.5) / dur_ms)) for k in range(int(dur_ms * 2) + 40)]
    win = max(grid[k + 33] - grid[k] for k in range(len(grid) - 33))
    def when(level):
        for i in range(1, 2000):
            tt = i * 0.5
            if ease(pts, min(1.0, tt / dur_ms)) >= level: return tt
        return None
    return dict(f1=ys[1], f2=ys[2] if len(ys) > 2 else 1.0, maxstep=max(steps), win=win, half=when(0.5), ninety=when(0.9))

PAIRS = [
    ("press", 120, "fourier icon swaps' scale and colours (--duration-control); glass's sortable ghost's landing fade (press exit clock)"),
    ("dock", 450, "fourier AppDock .page-seats-slot inline-size (--duration-slow)"),
    ("present", 300, "atlas VizPlate.css:65-66 left/top (--duration-normal)"),
    ("panel", 200, "keyframes SequenceTarget.css:192 lane drop (--duration-fast)"),
    ("present", 200, "Home Assistant arrive_view.ts:64-67 and Resident.ts:134 (--l-motion-show, 0.2 s)"),
    ("world", 450, "glass deck flat push, turn.css:174 (--duration-slow)"),
]
base, cure = stops(sys.argv[1]), stops(sys.argv[2])
durs_cure = {"dock_overture": 670}
print("| curve on clock | used by | tree | first frame | second frame | largest step in a frame | largest change in 16.7 ms | half at | 0.9 at |")
print("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
for row, ms, who in PAIRS:
    for label, s in (("v11.1.1", base), ("this patch", cure)):
        r = read(s[row], ms)
        print(f"| {row} over {ms} ms | {who} | {label} | {r['f1']:.3f} | {r['f2']:.3f} | {r['maxstep']:.3f} | {r['win']:.3f} | {r['half']:.1f} ms | {r['ninety']:.1f} ms |")
# value.js overture: the dock curve on the panel clock, which itself grows
for row, b_ms, c_ms, who in (("dock", 450, 670, "value.js overture.css:160 (the panel clock)"), ("present", 450, 670, "value.js overture.css:192 (the panel clock)")):
    rb, rc = read(base[row], b_ms), read(cure[row], c_ms)
    print(f"| {row} over the panel clock | {who} | v11.1.1 ({b_ms} ms) | {rb['f1']:.3f} | {rb['f2']:.3f} | {rb['maxstep']:.3f} | {rb['win']:.3f} | {rb['half']:.1f} ms | {rb['ninety']:.1f} ms |")
    print(f"| {row} over the panel clock | {who} | this patch ({c_ms} ms) | {rc['f1']:.3f} | {rc['f2']:.3f} | {rc['maxstep']:.3f} | {rc['win']:.3f} | {rc['half']:.1f} ms | {rc['ninety']:.1f} ms |")
# each curve on its own clock, for reference: v11.1.1's settle and this patch's horizon
OWN_B = {"press": 120, "present": 200, "dock": 210, "panel": 450, "bloom": 370, "world": 570}
OWN_C = {"press": 280, "present": 330, "dock": 430, "panel": 670, "bloom": 580, "world": 720}
for row in OWN_B:
    rb, rc = read(base[row], OWN_B[row]), read(cure[row], OWN_C[row])
    print(f"| {row} on its own clock | reference | v11.1.1 ({OWN_B[row]} ms) | {rb['f1']:.3f} | {rb['f2']:.3f} | {rb['maxstep']:.3f} | {rb['win']:.3f} | {rb['half']:.1f} ms | {rb['ninety']:.1f} ms |")
    print(f"| {row} on its own clock | reference | this patch ({OWN_C[row]} ms) | {rc['f1']:.3f} | {rc['f2']:.3f} | {rc['maxstep']:.3f} | {rc['win']:.3f} | {rc['half']:.1f} ms | {rc['ninety']:.1f} ms |")
