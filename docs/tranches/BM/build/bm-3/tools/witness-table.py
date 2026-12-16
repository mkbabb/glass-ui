# witness-table.py [w2|w3]: the landing's witness table and counts from readings/<round>/,
# per engine, base then cure (w3 by default). In w2, Chromium's reduced family is read from
# its rerun with the fold's corrected driver (chromium-<label>-reduced.json). In w3 the new
# cells also show round 2's player and demo (<engine>-r2.json), their red. Read-only.
import json, os, re, sys
ROUND = sys.argv[1] if len(sys.argv) > 1 else "w3"
L = f"/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/readings/{ROUND}"
W2 = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/readings/w2"
def load(engine, label, fam):
    """A family from this round's run, or round 2's where round 3 did not read it: the
    round-3 demo is round 2's but for the route transition's module (w3/demo-diff.txt)."""
    for d in ([L, W2] if ROUND == "w3" and label != "r2" else [L]):
        alt = f"{d}/{engine}-{label}-reduced.json"
        path = alt if fam == "reduced" and os.path.exists(alt) else f"{d}/{engine}-{label}.json"
        if not os.path.exists(path): continue
        cells = json.load(open(path)).get(fam)
        if cells is not None: return cells
    return None
def score(cells, part=None, cell=None):
    if cells is None: return "not run"
    sel = [c for c in cells if (part is None or c.get("part") == part) and (cell is None or c.get("cell") == cell) and not c.get("reading") and c.get("pass") is not None]
    rd = [c for c in cells if (part is None or c.get("part") == part) and (cell is None or c.get("cell") == cell) and (c.get("reading") or c.get("pass") is None)]
    if not sel: return f"reading ({len(rd)})" if rd else "-"
    return f"{sum(1 for c in sel if c['pass'] is True)}/{len(sel)}"
rows = [("tokens", None, None), ("entrance", None, None), ("running", None, None), ("canvas", None, None),
        ("cast", None, None), ("origin", None, None), ("player", None, None), ("player", None, "dip-class"),
        ("player", None, "dip-retarget"), ("player", None, "land-retarget"), ("player", None, "stop-retarget"),
        ("player", None, "dip-stop"), ("cold", None, None), ("reduced", None, None),
        ("reduced", "route-view-transition", None), ("reduced", "route-zoom", None), ("reduced", "dock-fold", None)]
NEW = {("player", "land-retarget"), ("player", "stop-retarget"), ("player", "dip-stop"), ("reduced", "route-zoom")}
for fam, part, cell in rows:
    name = f"`{fam}`" + (f" `{part}`" if part else "") + (f" `{cell}`" if cell else "")
    out = [name]
    for e in ("chromium", "webkit"):
        r2 = f" (round 2: {score(load(e, 'r2', fam), part, cell)})" if (fam, part or cell) in NEW else ""
        out.append(f"{score(load(e, 'base', fam), part, cell)} → {score(load(e, 'cure', fam), part, cell)}{r2}")
    print("| " + " | ".join(out) + " |")
for e in ("chromium", "webkit"):
    for lab in ("base", "cure"):
        p = f"{W2}/{e}-{lab}.json"
        if not os.path.exists(p): continue
        sw = json.load(open(p)).get("sweep") or {}
        for v in sw.get("views", []):
            g2 = {re.sub(r' [\d.]+s$', '', x) for x in v["g2"]}
            print(f"sweep {e} {lab} {v['view']} {v['theme']}: short {v['shortLegs']}, G-2 parts {len(g2)}, travel {v['travelLegs']}, long {v['longLegs']}, cut {v['cutLegs']}")
