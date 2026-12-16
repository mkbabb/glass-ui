# gridbin12.py <home-end-px> <reports-start-px> <crop.png>...: MEASURE-12 part H.4 (RU-305). On gridread12.mjs's crops (device scale 2, 10 px of room round
# Home and Reports side by side): each seat's box with the ink left out (contrast under 1.6 against the box's darkest
# pixel), its modal colour by m9/ink9.mjs's 16-level bins and by the same bins shifted half a bin, its three largest bins
# with their shares, and its median. Contrasts Home against Reports by each.
import struct, sys, zlib
def png(f):  # 8-bit RGB or RGBA, no interlace (Playwright's own)
    d = open(f, "rb").read(); i = 8; z = b""
    while i < len(d):
        n, t = struct.unpack(">I4s", d[i:i + 8]); c = d[i + 8:i + 8 + n]; i += 12 + n
        if t == b"IHDR": W, H, dep, ct = struct.unpack(">IIBB", c[:10]); assert dep == 8 and ct in (2, 6)
        elif t == b"IDAT": z += c
    k = 3 if ct == 2 else 4; r = zlib.decompress(z); st = W * k; prev = bytearray(st); rows = []; o = 0
    for _ in range(H):
        ft = r[o]; cur = bytearray(r[o + 1:o + 1 + st]); o += 1 + st
        for x in range(st):
            a = cur[x - k] if x >= k else 0; b = prev[x]; e = prev[x - k] if x >= k else 0
            if ft == 1: cur[x] = (cur[x] + a) & 255
            elif ft == 2: cur[x] = (cur[x] + b) & 255
            elif ft == 3: cur[x] = (cur[x] + (a + b) // 2) & 255
            elif ft == 4:
                q = a + b - e; pa, pb, pe = abs(q - a), abs(q - b), abs(q - e)
                cur[x] = (cur[x] + (a if pa <= pb and pa <= pe else b if pb <= pe else e)) & 255
        rows.append(cur); prev = cur
    return W, H, lambda x, y: tuple(rows[y][x * k:x * k + 3])
def lin(v):
    v /= 255; return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
def L(p): return 0.2126 * lin(p[0]) + 0.7152 * lin(p[1]) + 0.0722 * lin(p[2])
def CR(a, b):
    x, y = L(a), L(b); return (max(x, y) + 0.05) / (min(x, y) + 0.05)
def bins(pts, off):
    m = {}
    for p in pts:
        b = m.setdefault(tuple((c + off) >> 4 for c in p), [0, 0, 0, 0])
        for i in range(3): b[i] += p[i]
        b[3] += 1
    o = sorted(m.values(), key=lambda b: -b[3]); n = len(pts)
    return [([round(b[i] / b[3]) for i in range(3)], round(b[3] / n, 3)) for b in o[:3]]
E, S = int(sys.argv[1]), int(sys.argv[2])
for f in sys.argv[3:]:
    W, H, at = png(f); pad = 20
    seats = {"Home": (pad, pad, E, H - pad), "Reports": (S, pad, W - pad, H - pad)}
    out = {}
    for n, (x0, y0, x1, y1) in seats.items():
        pts = [at(x, y) for y in range(y0, y1) for x in range(x0, x1)]
        ink = min(pts, key=L); pts = [p for p in pts if CR(p, ink) >= 1.6]
        med = [sorted(p[i] for p in pts)[len(pts) // 2] for i in range(3)]
        out[n] = (bins(pts, 0), bins(pts, 8), med)
        print(f"{f.split('/')[-1]} {W}x{H} {n}: 16-level bins {out[n][0]}; shifted half a bin {out[n][1]}; median {med}")
    a, b = out["Home"], out["Reports"]
    print(f"  Home against Reports: bins {CR(a[0][0][0], b[0][0][0]):.3f}, shifted {CR(a[1][0][0], b[1][0][0]):.3f}, median {CR(a[2], b[2]):.3f}")
