# sum.py <json>: the critic's tables from a probe run.
import json, sys
d = json.load(open(sys.argv[1]))
print(f"{d['engine']} ({d['when']})\n")
print("| tree | dock | path | mode | opens at | Enlarge moved | largest step | width |\n|---|---|---|---|---|---|---|---|")
for c in d["cells"]:
    if c["scene"] != "dock": continue
    if "error" in c: print(f"| {c['label']} | {c['variant']} | {c['path']} | {c['mode']} | ERROR {c['error'][:80]} |"); continue
    o = f"{c['openAt']:.0f} ms" if c["opened"] else "stays folded"
    print(f"| {c['label']} | {c['variant']} | {c['path']} | {c['mode']} | {o} | {c['enlargeMoved']} | {c['maxStep']} | {c['width'][0]} to {c['width'][1]} (max {c['widthMax']}) |")
print("\n| tree | preset | dx | run fits | room (clip − Enlarge) | layers margin | peek | hits from Enlarge's edge (-1, -0.5, -0.05, +0.05, +0.5, +1) | pointer at columns | ring |\n|---|---|---|---|---|---|---|---|---|---|")
for c in d["cells"]:
    if c["scene"] != "scroll": continue
    if "error" in c: print(f"| {c['label']} | {c['preset']} | {c['dx']} | ERROR {c['error'][:80]} |"); continue
    h = dict((str(k), v) for k, v in c["hits"])
    hs = ", ".join(h.get(k, "?") for k in ["-1", "-0.5", "-0.05", "0.05", "0.5", "1"])
    ps = ", ".join(f"{x}:{w}" for x, w in c["pointer"])
    r = c.get("ring") or {}
    pk = c.get("peek") or {}
    print(f"| {c['label']} | {c['preset']} | {c['dx']} | {c['fits']} | {c['room']} | {c['layersMargin']} | {pk.get('seat')} {pk.get('visible')} px | {hs} | {ps} | {r.get('outlineWidth')}+{r.get('outlineOffset')} fv={r.get('focusVisible')} |")
print("\n| tree | close | mode | last box (top, h) | opacity | on screen when removed | still frames (ms) | visible still | removed at |\n|---|---|---|---|---|---|---|---|---|")
for c in d["cells"]:
    if c["scene"] != "sheet": continue
    if "error" in c: print(f"| {c['label']} | {c['close']} | {c['mode']} | ERROR {c['error'][:80]} |"); continue
    lb = c["lastBox"]
    print(f"| {c['label']} | {c['close']} | {c['mode']} | {lb[1]}, {lb[3]} | {c['lastOpacity']} | {c['visibleWhenRemoved']} | {c['stillFrames']} ({c['stillMs']}) | {c['stillOnScreen']} | {c['goneAt']} |")
