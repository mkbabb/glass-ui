#!/usr/bin/env python3
"""r3sum.py <engine>: the figures the landing quotes from r3.mjs's readings on one engine
(readings/r3-r3-<engine>.json, and r3-r3turn-chromium.json for Chromium's turn cell)."""
import json, sys
from pathlib import Path
R = Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140/readings")
e = sys.argv[1]
d = json.load(open(R / f"r3-r3-{e}.json"))
if e == "chromium" and (R / "r3-r3turn-chromium.json").exists():
    d["cells"]["turn"] = json.load(open(R / "r3-r3turn-chromium.json"))["cells"]["turn"]
    d["tally"].update(json.load(open(R / "r3-r3turn-chromium.json"))["tally"])
print(d.get("version"))
for k, v in d["tally"].items(): print(f"  {k}: {v['green']} green, {v['red']} red")
for b in d["cells"]["lit"]:
    print("lit", b, sorted({(k.split('/')[0], r["lit"]) for k, r in d["cells"]["lit"][b].items()}))
for b in d["cells"]["turn"]:
    print("turn", b, sorted({(k, r["after"]["lit"], r["after"]["portRtl"], r["after"]["scrollLeft"]) for k, r in d["cells"]["turn"][b].items()}))
for b in d["cells"]["flip"]:
    lv = [l["lastRamp"] for r in d["cells"]["flip"][b].values() for l in r["leaves"]]
    fr = [l["at"] - r["fitsFrom"] for r in d["cells"]["flip"][b].values() for l in r["leaves"]]
    st = [r["maxStep"] for r in d["cells"]["flip"][b].values()]
    print("flip", b, "last masked ramp", (round(min(lv), 3), round(max(lv), 3)) if lv else None, "frames after fit", (min(fr), max(fr)) if fr else None, "max step", max(st) if st else None)
for b in d["cells"]["fast"]:
    lv = [l["lastRamp"] for r in d["cells"]["fast"][b].values() for l in r["leaves"]]
    nf = [r["narrowingFrames"] for r in d["cells"]["fast"][b].values()]
    print("fast", b, "last masked ramp", (round(min(lv), 3), round(max(lv), 3)) if lv else None, "narrowing frames", (min(nf), max(nf)))
