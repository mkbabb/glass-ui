#!/usr/bin/env python3
"""compare.py <a.json> <b.json>: the plate edge in each cell both runs read alive, at rest
folded, at a forced t of 0, 0.5 and 1, open at rest, and on every frame of the fold the two
runs share (by frame order), as the largest channel difference in 0-255 levels (alpha too);
and each cell's crash and warnings side by side."""
import json, re, sys

def t_of(v):
    m = re.match(r"^calc\(1 - ([\d.e-]+)\)$", str(v or ""))
    try:
        return 1 - float(m.group(1)) if m else float(v)
    except (TypeError, ValueError):
        return None

def rgba(c):
    if not c: return None
    n = [float(x) for x in re.findall(r"-?[\d.]+(?:e-?\d+)?", c)]
    k = 255 if c.startswith("color(") else 1
    return [n[0]*k, n[1]*k, n[2]*k, (n[3] if len(n) > 3 else 1)*255]

def diff(a, b):
    a, b = rgba(a), rgba(b)
    return None if a is None or b is None else max(abs(x - y) for x, y in zip(a, b))

A, B = (json.load(open(p)) for p in sys.argv[1:3])
rows_b = {r["id"]: r for r in B["rows"]}
worst = 0.0
print(f"{A['label']} {A['engine']} {A['version']}  against  {B['label']} {B['engine']} {B['version']}")
for ra in A["rows"]:
    rb = rows_b.get(ra["id"])
    if rb is None: continue
    w = f"warned {len(ra.get('warnings', []))}/{len(rb.get('warnings', []))}"
    if ra["crashed"] or rb["crashed"]:
        print(f"  {ra['id']}: crashed {ra['crashed']}/{rb['crashed']} {w}")
        continue
    ds = []
    for key in ("folded", "open", "after"):
        for pa, pb in zip(ra.get(key) or [], rb.get(key) or []):
            ds.append(diff(pa["top"], pb["top"]))
    for t in ("t0", "t05", "t1"):
        for pa, pb in zip((ra.get("forced") or {}).get(t, []), (rb.get("forced") or {}).get(t, [])):
            ds.append(diff(pa, pb))
    # Fold frames: each frame of a matched to the frame of b at the same t (within 0.0005).
    fb = [(t_of(y["t"]), y["top"]) for y in rb.get("fold") or [] if t_of(y["t"]) is not None]
    fs = []
    for x in ra.get("fold") or []:
        tx = t_of(x["t"])
        if tx is None or not fb: continue
        ty, top = min(fb, key=lambda f: abs(f[0] - tx))
        if abs(ty - tx) < 0.0005:
            fs.append(diff(x["top"], top))
    ds = [d for d in ds if d is not None]
    fs = [d for d in fs if d is not None]
    m = max(ds + fs) if ds + fs else None
    worst = max(worst, m or 0)
    print(f"  {ra['id']}: max {m:.4f} levels, {len(ds)} rest and forced reads, {len(fs)} fold frames at a shared t, {w}" if m is not None else f"  {ra['id']}: no reads")
print(f"largest difference: {worst:.4f} levels")
