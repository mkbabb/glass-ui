# summ.py <reading.json>...: one line per cell and tree (and per kind for the multi-case cells).
import json, sys
for path in sys.argv[1:]:
    d = json.load(open(path))
    print("##", path, d.get("engine"), d.get("scheme"), d.get("motion"))
    for cell, trees in d["cells"].items():
        for t, v in trees.items():
            if cell == "dockswitch" and isinstance(v, dict) and "drag" in v:
                for k, r in v.items():
                    print(cell, t, k, {x: r.get(x) for x in ["end", "layer", "commits", "reversals", "largestReversal", "largestStep", "minOpacity"]})
            elif cell == "tabsedge" and isinstance(v, dict) and "late" in v:
                for k, r in v.items():
                    print(cell, t, k, {x: r.get(x) for x in ["end", "largestStep", "jumps", "asks"]})
            elif cell == "tabdrag" and "slow" in v:
                for k, r in v.items():
                    print(cell, t, k, {x: r.get(x) for x in ["endX", "model", "commits", "medianTrailHeld", "moveAtReleaseFrame", "reversals", "largestReversal", "maxX"]})
            else:
                s = json.dumps({k: x for k, x in v.items() if k not in ("trace", "frames")}) if isinstance(v, dict) else json.dumps(v)
                print(cell, t, s[:420])
