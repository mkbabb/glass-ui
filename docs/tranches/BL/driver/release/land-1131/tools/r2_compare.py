#!/usr/bin/env python3
"""r2_compare.py <round-1 json> <round-2 json>: the head's reading against round 1's at
c403bf10c, cell by cell (rows keyed by `cell` or `id`). Prints the cells on each side, how
many were alive and crashed, the numeric readings paired by path (pixel counts and frame
counts left out: they move with timing, not colour), how many differ and by how much, and
for the dock the edge colours at t = 0, 0.5 and 1, which must be equal as strings."""
import json
import sys

SKIP = {"glyphs", "n", "mid", "tMin", "tMax"}


def rows(path):
    d = json.load(open(path))
    rs = d.get("rows") or d.get("results") or []
    out = {}
    for r in rs:
        k = r.get("cell") or r.get("id")
        if "theme" in r and r.get("cell"):
            k = f"{k} | {r['theme']}"
        out[k] = r
    return d.get("version"), out


def leaves(x, p=""):
    if isinstance(x, dict):
        for k, v in x.items():
            if k in SKIP:
                continue
            yield from leaves(v, f"{p}.{k}")
    elif isinstance(x, list):
        for i, v in enumerate(x):
            yield from leaves(v, f"{p}[{i}]")
    elif isinstance(x, bool) or x is None:
        return
    elif isinstance(x, (int, float)):
        yield p, x


def alive(r):
    return not r.get("crashed") and not r.get("error")


v1, a = rows(sys.argv[1])
v2, b = rows(sys.argv[2])
print(f"round 1: {len(a)} cells ({v1}); round 2: {len(b)} cells ({v2})")
print(f"alive: {sum(map(alive, a.values()))} -> {sum(map(alive, b.values()))}; "
      f"crashed: {sum(bool(r.get('crashed')) for r in a.values())} -> {sum(bool(r.get('crashed')) for r in b.values())}")
missing = sorted(set(a) ^ set(b))
if missing:
    print("cells on one side only:", missing)
status = [k for k in a if k in b and alive(a[k]) != alive(b[k])]
print("cells whose state differs:", status or "none")
n = diff = 0
worst = []
edges = edge_diff = 0
for k in a:
    if k not in b:
        continue
    lb = dict(leaves(b[k]))
    for p, x in leaves(a[k]):
        if p in lb:
            n += 1
            d = abs(lb[p] - x)
            if d > 1e-9:
                diff += 1
                worst.append((d, k, p, x, lb[p]))
    for key in ("t0", "t05", "t1"):
        x, y = (a[k].get("at") or {}).get(key), (b[k].get("at") or {}).get(key)
        if x is not None or y is not None:
            edges += 1
            edge_diff += x != y
worst.sort(reverse=True)
print(f"numeric readings paired: {n}; differ: {diff}; largest: "
      + (f"{worst[0][0]:.3f} ({worst[0][1]} {worst[0][2]}: {worst[0][3]} -> {worst[0][4]})" if worst else "none"))
print(f"over 0.05: {sum(w[0] > 0.05 for w in worst)}")
for w in worst[:5]:
    if w[0] > 0.05:
        print(f"  {w[0]:.3f} {w[1]} {w[2]}: {w[3]} -> {w[4]}")
if edges:
    print(f"dock edge colours paired: {edges}; differ: {edge_diff}")
