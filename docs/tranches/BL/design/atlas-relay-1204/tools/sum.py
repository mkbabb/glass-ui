# sum.py <c1.json> [w1.json]: the dock and sheet cells as two markdown tables per engine.
import json, sys
for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"\n{d['engine']} ({d['when']})\n")
    print("| tree | dock | path | opens at | Table and Enlarge move | width |")
    print("|---|---|---|---|---|---|")
    for c in d["cells"]:
        if c["scene"] != "dock": continue
        if "error" in c: print(f"| {c['label']} | {c['variant']} | {c['path']} | error: {c['error'][:80]} | | |"); continue
        oa = f"{c['openAt']:.0f} ms" if c["opened"] else "stays folded"
        print(f"| {c['label']} | {c['variant']} | {c['path']} | {oa} | {c['tableMoved']:g}, {c['enlargeMoved']:g} px | {c['width'][0]:g} to {c['width'][1]:g} |")
    print("\n| tree | close | its last painted box (top, height) | on screen when removed | frames at that box | removed at |")
    print("|---|---|---|---|---|---|")
    for c in d["cells"]:
        if c["scene"] != "sheet": continue
        if "error" in c: print(f"| {c['label']} | {c['close']} | error: {c['error'][:80]} | | | |"); continue
        b = c["lastBox"]
        print(f"| {c['label']} | {c['close']} | {b[1]:g}, {b[3]:g} | {c['visibleAtRest']:g} px | {c['stillFrames']} ({c['stillMs']:g} ms) | {c['goneAt']:.0f} ms |")
