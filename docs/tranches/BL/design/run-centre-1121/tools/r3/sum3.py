# sum3.py <engine>-shadow.json: the round-3 cells' verdicts, the row (r3-0) against the cure
# (r3-1). A move or key cell under Reduce Motion is GREEN when no frame carries more than half
# the travel and the seat ends within 1 px of the port's centre, RED when one frame carries more.
# A noclock cell is GREEN when the run says why once (one console warning), RED when it says
# nothing. Full-motion cells are a guard: both trees glide.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"])
for k, rows in d["cells"].items():
    ctx, scene = k.split("|")
    by = {(r["tree"], r["cell"]): r for r in rows}
    for sh in (0, 1):
        cell = f"{scene}-shadow{sh}"
        line = [f"{ctx:24} {cell:16}"]
        for tree in ("r3-0", "r3-1"):
            r = by.get((tree, cell))
            if not r:
                line.append(f"{tree}: -")
                continue
            if scene == "noclock":
                ok = r["warns"] == 1 if "reduce" in ctx else r["warns"] == 0
            else:
                ok = (r["bigShare"] or 0) <= 0.5 and abs(r["endDelta"]) <= 1
            line.append(f"{tree} {'GREEN' if ok else 'RED  '} {r['bigStep']}/{r['travel']} px, {r['moving']} frames, end {r['endDelta']}, warns {r['warns']}")
        print(" | ".join(line))
    for r in rows:
        if r["cell"].endswith("errors") or r["cell"] == "error":
            print("  ", r)
