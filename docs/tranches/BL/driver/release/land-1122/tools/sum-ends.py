#!/usr/bin/env python3
"""sum-ends.py <ends.json>...: ends.mjs readings summed by label and form.

Per label and form: cells green, the reads by kind (start, end, centred, fits), the widest
empty plate at a side of a scrolling run, the narrowest neighbour a centred seat shows, the
largest centring error, the cap at a flush end, and every red read with its reasons."""
import json
import sys

for path in sys.argv[1:]:
    rows = json.load(open(path))
    print(path.rsplit("/", 1)[-1], len(rows), "cells")
    groups = {}
    for r in rows:
        groups.setdefault((r["label"], r["cell"]["form"]), []).append(r)
    for (label, form), cells in sorted(groups.items()):
        reads = [x for c in cells for x in c.get("reads", [])]
        errors = [c for c in cells if c.get("error")]
        kinds = {}
        for x in reads:
            kinds[x.get("kind")] = kinds.get(x.get("kind"), 0) + 1
        scroll = [x for x in reads if x.get("scrolls")]
        empty = max((max(x["emptyLeft"], x["emptyRight"]) for x in scroll), default=None)
        centred = [x for x in reads if x.get("kind") == "centred"]
        peek = min((min(b for b in x["beside"] if b is not None) for x in centred if any(b is not None for b in x["beside"])), default=None)
        off = max((abs(x["offset"]) for x in centred), default=None)
        ends = [x for x in reads if x.get("kind") in ("start", "end")]
        cap = max((x["capLead"] if x["kind"] == "start" else x["capTrail"] for x in ends if x.get("capLead") is not None), default=None)
        green = sum(1 for c in cells if all(x.get("green") for x in c.get("reads", [])) and c.get("reads"))
        print(f"  {label:6} {form:5} green {green}/{len(cells)} errors {len(errors)} kinds {kinds} "
              f"widest side {empty} narrowest peek {peek} centring error {off} end cap {cap}")
        for c in cells:
            for x in c.get("reads", []):
                if not x.get("green"):
                    cell = c["cell"]
                    print(f"    RED {cell['scheme']} dpr {cell['dpr']} {cell['width']} {x['how']} cur {x['current']}: "
                          f"{x.get('kind')} pos {x.get('pos')}/{x.get('max')} empty {x.get('emptyLeft')}|{x.get('emptyRight')} "
                          f"caps {x.get('capLead')}|{x.get('capTrail')} {x.get('why')}")
        for c in errors:
            print(f"    ERROR {c['cell']} {str(c['error'])[:120]}")
