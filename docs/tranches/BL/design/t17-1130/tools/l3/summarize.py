#!/usr/bin/env python3
"""summarize.py <a.json> [b.json ...]: one line per cell of the substrate change probe:
the change's size, the share at the first capture, the time to 95%, the largest step
between captures, and the number of captures."""
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"{f.rsplit('/', 1)[-1]}  {d.get('engine')} {d.get('version')}" + (f"  STOPPED {d['stopped']}" if d.get("stopped") else ""))
    for k, v in d["cells"].items():
        if "error" in v:
            print(f"  {k:22} error {v['error'][:120]}"); continue
        first = v["first"]
        print(f"  {k:22} change {v['totalChange']:6.2f}  still {v['stillNoise']:.3f}  first {first['share']} at {first['ms']} ms"
              f"  95% at {v['firstTo95Ms']} ms  largest step {v['largestStep']}  captures {v['captures']}  errors {len(v['errors'])}")
