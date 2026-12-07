#!/usr/bin/env python3
"""critic-r3/summ.py <json>...: the critic's round 3 tables from probe.mjs and edge3.mjs reads."""
import json, sys
from collections import defaultdict

def rng(xs):
    xs = [x for x in xs if x is not None]
    if not xs: return "-"
    a, b = min(xs), max(xs)
    return f"{a:.2f}" if abs(a - b) < 0.005 else f"{a:.2f}-{b:.2f}"

for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"## {path.split('/')[-1]} ({d['engine']} {d.get('version','')})")
    cells = d.get("cells", {})
    if "profile" in cells:
        g = defaultdict(list)
        for r in cells["profile"]:
            g[(r["tree"], r["scheme"], r["width"], r["state"])].append(r)
        for k, rs in sorted(g.items()):
            red = [r for r in rs if r["long"]["d"] > 1.5]
            print(f"profile {k}: n={len(rs)} RED={len(red)} long {rng([r['long']['d'] for r in rs])} short {rng([r['short']['d'] for r in rs])}")
    for cell in ("words", "hwords", "forced"):
        if cell not in cells: continue
        g = defaultdict(list)
        for r in cells[cell]:
            tone = r["k"].split(":")[1] if r["k"].count(":") >= 2 else r["k"]
            case = r["k"].split(":")[-1]
            kind = "glyph" if case in ("icon", "easing") else "words"
            g[(r["tree"], r["scheme"], tone, kind)].append(r)
        for k, rs in sorted(g.items()):
            worst = [t["worst"] for r in rs for t in r["thirds"] if t and t.get("worst")]
            print(f"{cell} {k}: n={len(rs)} best-min {rng([r['min'] for r in rs])} worst {rng(worst)}")
    if "step" in cells:
        g = defaultdict(list)
        for r in cells["step"]:
            g[(r["tree"], r["scheme"], r["width"])].append(r)
        for k, rs in sorted(g.items()):
            print(f"step {k}: cr {rng([r['cr'] for r in rs])} dL {rng([r['dL'] for r in rs])} evenD {rng([r['evenD'] for r in rs])}")
    for cell in ("fade", "ring"):
        for r in cells.get(cell, []):
            if cell == "fade":
                print(f"fade {r['tree']} {r['scheme']} RM={r['reduced']}: in {r['on']['flood']} steps {r['on']['start']}->{r['on']['end']} fills {r['on']['fills']} | out {r['off']['flood']} {r['off']['start']}->{r['off']['end']} fills {r['off']['fills']}")
            else:
                print(f"ring {r['tree']} {r['scheme']} RM={r['reduced']}: top {r['top']} in {r['in']} out {r['out']}")
    if "rows" in d:
        g = defaultdict(list)
        for r in d["rows"]:
            parts = r["k"].split(":")
            sel = "rest" if parts[-1] in ("rest", "off") else "on"
            g[(r["tree"], r["scheme"], r["width"], sel)].append(r)
        for k, rs in sorted(g.items()):
            dips = {s: [r["seam"][s]["dip"] for r in rs] for s in ("L", "R", "T", "B")}
            print(f"seam {k}: n={len(rs)} " + " ".join(f"{s} {rng(v)}" for s, v in dips.items()))
