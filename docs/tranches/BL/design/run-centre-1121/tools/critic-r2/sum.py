"""sum.py <critic2.json>...: the round-2 critic's cells, one line each.

shadow: under Reduce Motion a glide holds when no frame carries more than half the travel
(bigShare <= 0.5); under full motion the same. pix: pixels differing from the base's first
load (the base's second load is the noise). The rest print their readings.
"""
import json
import sys

for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"## {path} ({d['engine']} {d['version']})")
    for key, rows in d["cells"].items():
        ctx, scene = key.split("|")
        for r in rows:
            cell = r.get("cell")
            tree = r.get("tree")
            if cell == "error" or cell.endswith("-errors"):
                print(f"{ctx:24} {tree:5} {cell:16} {r.get('error') or r.get('errors')}")
                continue
            if scene == "shadow":
                v = "" if tree == "base" else ("HOLDS" if (r["bigShare"] or 0) <= 0.5 else "ONE-FRAME")
                print(f"{ctx:24} {tree:5} {cell:16} travel {r['travel']:7} big {r['bigStep']:7} share {r['bigShare']} moving {r['moving']} end {r['endDelta']} {v}")
            elif scene in ("rapid", "keys"):
                extra = f" focused {r.get('focused')} at {r.get('focusedDelta')}" if scene == "keys" else ""
                print(f"{ctx:24} {tree:5} {cell:16} travel {r['travel']} big {r['bigStep']} share {r['bigShare']} rev {r['reversals']} end {r.get('endDelta', r.get('curDelta'))} snap '{r['snap']}'{extra}")
            elif scene == "refold":
                print(f"{ctx:24} {tree:5} {cell:16} away {r['awayDelta']} end {r['endDelta']} travel {r['travel']} bigShown {r['bigShownStep']} at {r['bigAt']}")
            else:
                print(f"{ctx:24} {tree:5} {cell:16} {json.dumps({k: v for k, v in r.items() if k not in ('tree', 'cell', 'posFrames', 'states')})}")
    for key, v in d.get("pix", {}).items():
        print(f"pix {key:48} {v}")
