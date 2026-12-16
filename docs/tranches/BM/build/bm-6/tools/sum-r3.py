#!/usr/bin/env python3
"""Sums round 3's readings for the two changed witnesses. Usage: sum-r3.py <side> <engine>."""
import json, pathlib, sys
L = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-6/readings/r3")
side, eng = sys.argv[1], sys.argv[2]
d = L / side
v = d / f"veil-{eng}.json"
if v.exists():
    r = json.load(open(v))["readings"]
    under = [x["under"]["worst"] for x in r.values() if "under" in x]
    rung = {k: x["underOverlayRung"]["worst"] for k, x in r.items() if "underOverlayRung" in x}
    blurs = sorted({tuple(x.get("blurs", [])) for k, x in r.items() if not k.startswith("sheet")})
    print("veil: worst under any plate (rung 0):", max(under) if under else None)
    print("veil: rung 50 under the default plate:", rung)
    print("veil: blur sets:", blurs)
c = d / f"chrome-in-panel-{eng}.json"
if c.exists():
    r = json.load(open(c))["readings"]
    for k, x in r.items():
        if k.startswith("media"):
            print(k, "panel", x.get("panelDisplay"), "rest", x.get("rest"), "media", x.get("media"), "gap", x.get("gap"))
    heads = {k: (x.get("rowHeight"), x.get("footBelowViewport"), x.get("aheadIn"), x.get("aheadOut")) for k, x in r.items() if k.startswith("head row")}
    print("head rows (height, foot below, ahead in, out):", heads)
