#!/usr/bin/env python3
"""summarize.py <readings/x.json>...: one line per cell, base beside cure, as ROOT.md quotes them."""
import json, sys

def sheet(v):
    out = [f"rows {v['rows']}"]
    if "titleTopInSheet" in v:
        out.append(f"title top {v['titleTopInSheet']}, mid to close mid {v['titleMidToCloseMid']}, on close row {v['titleOnCloseRow']}")
    if "bodyTopInSheet" in v:
        out.append(f"body top {v['bodyTopInSheet']}")
    out.append(f"close {v['closeBox'][0]}x{v['closeBox'][1]} takes face {v['closeTakesItsPress']}")
    out.append(f"grip hit {v['gripHit']} drags {v['gripDrags']} {v['dragDetent']}")
    if "clearPressed" in v:
        out.append(f"clear point {v['clearTakesItsPoint']} pressed {v['clearPressed']} rung after {v['detentAfterClear']}")
    return "; ".join(out)

def type_(v):
    cap = sorted(set(v["captions"].values())); sm = sorted(set(v["small"].values())); fl = sorted(set(v["fields"].values()))
    return f"{'coarse' if v['coarse'] else 'fine'}; captions {cap}; small {sm}; fields {fl}"

for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"## {path.split('/')[-1]} ({d['engine']} {d.get('version')})")
    keys = list(d["cells"][d["labels"][0]].keys())
    for k in keys:
        for label in d["labels"]:
            v = d["cells"][label].get(k)
            if v is None: continue
            if k.startswith("sheet:"): line = sheet(v)
            elif k.startswith("type:"): line = type_(v)
            elif k == "hold:touch:390":
                line = f"pressed {v['pressed']['overflow'] or 'let go'}; swiped scrollY {v['swiped']['scrollY']} ({v['swiped']['overflow'] or 'let go'}); lifted {v['lifted']['overflow'] or 'let go'}; held under finger {v['pageHeldUnderFinger']}"
            elif k == "hold:script:390":
                line = f"held {v['held']}; closed under finger {v['closedUnderFinger'] or 'let go'}; lifted {v['lifted'] or 'let go'}; waits {v['waitsForLift']}"
            else:
                line = f"site {v['site']}, both {v['both']}, one left {v['oneLeft']}, none {v['none'] or 'let go'}; one lock {v['oneLock']}"
            print(f"- {k} {label}: {line}")
