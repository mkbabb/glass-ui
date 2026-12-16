#!/usr/bin/env python3
"""sites_diff.py <set> <engine>...: the WCAG lane's cure (design/wcag-1131/logs/
cells.cure.<set>.<engine>.json) against the head (readings/cells.fix.<set>.<engine>.json),
cell by cell (matched by theme, ground and pointer; the lane's fine 1280 against the head's
fine 1440): every numeric reading both hold, the largest difference, the lowest reading on
the head, and the cells alive, crashed or errored on each side."""
import json
import pathlib
import sys

L = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/logs")
H = pathlib.Path(__file__).resolve().parent.parent / "readings"
SKIP = {"coarse", "dark", "active", "hover", "rm", "highlighted", "visible"}


def leaves(x, path=()):
    if isinstance(x, dict):
        for k, v in x.items():
            if k not in SKIP:
                yield from leaves(v, path + (k,))
    elif isinstance(x, (int, float)) and not isinstance(x, bool):
        yield path, float(x)


def key(cell):
    return cell.replace("fine-1280", "fine-W").replace("fine-1440", "fine-W").split(" coarse=")[0]


set_ = sys.argv[1]
for engine in sys.argv[2:]:
    a = json.loads((L / f"cells.cure.{set_}.{engine}.json").read_text())["results"]
    b = json.loads((H / f"cells.fix.{set_}.{engine}.json").read_text())["results"]
    A = {key(r["cell"]): r for r in a if not isinstance(r.get("error"), str)}
    B = {key(r["cell"]): r for r in b if not isinstance(r.get("error"), str)}
    n, worst, low = 0, (0.0, ""), (99.0, "")
    for k in sorted(set(A) & set(B)):
        va, vb = dict(leaves(A[k])), dict(leaves(B[k]))
        for p in set(va) & set(vb):
            if p[-1] not in ("drawn", "edgeMin", "edge", "fill") and not p[-1].startswith("min"):
                continue
            n += 1
            d = abs(va[p] - vb[p])
            if d > worst[0]:
                worst = (d, f"{k} {'.'.join(p)} {va[p]} -> {vb[p]}")
            if p[-1] == "drawn" and vb[p] < low[0]:
                low = (vb[p], f"{k} {'.'.join(p)}")
    bad = lambda rs: sum(1 for r in rs if r.get("crashed") or isinstance(r.get("error"), str))
    print(
        f"{set_} {engine}: cells {len(a)} (lane) / {len(b)} (head), crashed or errored {bad(a)} / {bad(b)}; "
        f"matched {len(set(A) & set(B))}; {n} readings; largest difference {worst[0]:.2f} ({worst[1]}); "
        f"lowest drawn on the head {low[0]} ({low[1]})"
    )
