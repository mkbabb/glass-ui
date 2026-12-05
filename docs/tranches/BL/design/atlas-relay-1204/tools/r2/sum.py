# sum.py <readings/r2> : tabulates round 2's dock, scroll, seam and sheet cells as markdown.
import json, sys, os
R = sys.argv[1]
def load(n):
    p = os.path.join(R, n)
    return json.load(open(p))["cells"] if os.path.exists(p) else []
for eng, run, seam in (("Chromium", "c1.json", "seam-c1.json"), ("WebKit", "w1.json", "seam-w1.json")):
    cells = load(run)
    print(f"\n### {eng}: atlas's figure dock (a fresh page per cell)\n")
    print("| tree | dock | path | mode | opened | Enlarge moved | Table moved | largest step | width first, last (max) |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
    for c in cells:
        if c.get("scene") != "dock": continue
        if "error" in c:
            print(f"| {c['label']} | {c['variant']} | {c['path']} | {c['mode']} | error: {c['error'][:80]} | | | | |"); continue
        print(f"| {c['label']} | {c['variant']} | {c['path']} | {c['mode']} | {c['openAt'] if c['opened'] else 'stays folded'} | {c['enlargeMoved']} | {c['tableMoved']} | {c['maxStep']} | {c['width'][0]}, {c['width'][1]} ({c['widthMax']}) |")
    print(f"\n### {eng}: the open dock whose run overflows (device scale 1)\n")
    print("| tree | preset | page offset | fits | room Enlarge to clip | peek | inside Enlarge (-0.5, -0.25, -0.05) | pointer at the columns either side |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- |")
    for c in cells:
        if c.get("scene") != "scroll": continue
        if "error" in c:
            print(f"| {c['label']} | {c['preset']} | {c['dx']} | error {c['error'][:60]} | | | | |"); continue
        h = dict((str(o), w) for o, w in c["hits"])
        pk = c["peek"]["seat"] + " " + str(c["peek"]["visible"]) if c.get("peek") else "none"
        print(f"| {c['label']} | {c['preset']} | {c['dx']} | {c['fits']} | {c['room']} | {pk} | {h['-0.5']}, {h['-0.25']}, {h['-0.05']} | {', '.join(f'{x}:{w}' for x, w in c['pointer'])} |")
    s = load(seam)
    print(f"\n### {eng}: a real press inside Enlarge, device scale 2\n")
    print("| tree | preset | page offset | point | Enlarge ends | hover | click |")
    print("| --- | --- | --- | --- | --- | --- | --- |")
    for c in s:
        if "error" in c:
            print(f"| {c['label']} | {c['preset']} | {c['dx']} | {c['off']} | error {c['error'][:60]} | | |"); continue
        print(f"| {c['label']} | {c['preset']} | {c['dx']} | {round(c['x'],3)} | {round(c['enlargeRight'],3)} | {c['hover']} | {c['click']} |")
sheet = load("c2.json")
if sheet:
    print("\n### Chromium: atlas's detail sheet\n")
    print("| tree | close | mode | last box (top, height) | on screen when removed | still frames | removed at |")
    print("| --- | --- | --- | --- | --- | --- | --- |")
    for c in sheet:
        if "error" in c:
            print(f"| {c['label']} | {c['close']} | {c['mode']} | error {c['error'][:60]} | | | |"); continue
        print(f"| {c['label']} | {c['close']} | {c['mode']} | {c['lastBox'][1]}, {c['lastBox'][3]} | {c['visibleWhenRemoved']} | {c['stillFrames']} | {c['goneAt']} |")
