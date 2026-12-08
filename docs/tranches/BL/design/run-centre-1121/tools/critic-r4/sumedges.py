#!/usr/bin/env python3
# sumedges.py <edges.json>...: one line per edge cell (critic4.mjs), 11.2.1 (base-br) beside the row
# (row4). The frame path is left out; `bigShare` is the largest one-frame step as a share of the
# travel (1 is one frame), `against` counts frames that move against the travel.
import json
import sys

SKIP = {"path", "tree", "cell"}
for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"== {path.rsplit('/', 1)[-1]} ({d['engine']} {d['version']})")
    for key, rows in d["cells"].items():
        ctx = key.split("|")[0]
        for r in rows:
            rest = " ".join(f"{k}={v}" for k, v in r.items() if k not in SKIP)
            print(f"{ctx:22} {r['tree']:8} {r['cell']:26} {rest}")
