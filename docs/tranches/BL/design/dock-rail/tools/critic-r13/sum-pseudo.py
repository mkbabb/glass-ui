# sum-pseudo.py (the round-13 critic) <json>...: for the pseudo and restyle cells, per frame from the fold, what
# the old place paints of each seat's ::after (pseudo) or icon (restyle): the copy's opacity times the part's, at
# each copy's x; the CSS animations on the copy; and the largest one-frame step at the old place.
import json, sys
for path in sys.argv[1:]:
    d = json.load(open(path))
    print("==", path.split("/")[-1], d["engine"], d["version"])
    for key, cell in d["cells"].items():
        if "error" in cell: print(" ", key, "ERROR", cell["error"]); continue
        rows = cell["rows"]; marks = {m["n"]: m["t"] for m in cell["marks"]}
        fold = marks.get("fold", 0)
        pre = next((r for r in reversed(rows) if not r["collapsed"]), None)
        olds = sorted({g[1] for g in pre["regs"] if g[0] == "real"}) if pre else []
        series = {x: [] for x in olds}
        anims = []
        for r in rows:
            if r["t"] < fold - 20: continue
            for x in olds:
                at = [g for g in r["regs"] if abs(g[1] - x) <= 1]
                v = 1.0
                for g in at:
                    part = min(g[3]) if g[3] else 1
                    v *= (1 - g[2] * part)
                series[x].append(round(1 - v, 3))
            anims.append([g[4] for g in r["regs"] if g[0] == "copy" and g[4]])
        steps = {x: max((abs(a - b) for a, b in zip(s, s[1:])), default=0) for x, s in series.items()}
        print(" ", key, "marks", marks)
        for x in olds: print("    x=%d" % x, series[x][:10], "largest step", round(steps[x], 3))
        print("    copy CSS animations per frame:", [a for a in anims[:8]])
