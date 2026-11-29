# regions.py <a.js> <b.js>: bytes per `//#region` of two builds of one chunk. python3 -I.
import re, sys
def regions(p):
    out, cur, buf = {}, "(head)", []
    for line in open(p, encoding="utf-8"):
        m = re.match(r"//#region (\S+)", line)
        if m:
            out[cur] = out.get(cur, 0) + sum(map(len, buf)); cur, buf = m.group(1), []
        elif line.startswith("//#endregion"):
            out[cur] = out.get(cur, 0) + sum(map(len, buf)); cur, buf = "(between)", []
        else:
            buf.append(line)
    out[cur] = out.get(cur, 0) + sum(map(len, buf))
    return out
a, b = regions(sys.argv[1]), regions(sys.argv[2])
for k in sorted(set(a) | set(b), key=lambda k: -(b.get(k, 0) - a.get(k, 0))):
    d = b.get(k, 0) - a.get(k, 0)
    if d: print(f"{d:+6d} {a.get(k,0):6d} -> {b.get(k,0):6d}  {k}")
