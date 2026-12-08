#!/usr/bin/env python3
"""r3-ratchet.py <before.json> <after.json>: two `npm pack --dry-run --json` listings, file by file:
the unpacked totals and each file whose size changed, appeared or left."""
import json, sys

def load(p):
    d = json.load(open(p))
    d = d[0] if isinstance(d, list) else d
    return d["unpackedSize"], {f["path"]: f["size"] for f in d["files"]}

(a, fa), (b, fb) = load(sys.argv[1]), load(sys.argv[2])
print(f"before {a} {len(fa)}")
print(f"after  {b} {len(fb)}")
print(f"delta  {b - a} {len(fb) - len(fa)}")
for p in sorted(set(fa) | set(fb)):
    x, y = fa.get(p), fb.get(p)
    if x != y:
        print(f"  {'+' if y is not None and (x is None or y > x) else ''}{(y or 0) - (x or 0):>6} {p}{'' if x is not None else ' (new)'}{'' if y is not None else ' (gone)'}")
