# sum4.py <probe4.json>: one line per cell, with a verdict.
# hold: on a row with the centring (any tree but base3), GREEN when the pressed seat becomes
#   current, the run did not move while the button was down, the pressed seat ends within 1 px
#   of the port's centre, and under Reduce Motion no frame carries more than half the travel. On
#   base3 (11.2.1), which reaches on the press's focus and centres nothing, GREEN is the critic's
#   measure there: the pressed seat becomes current.
# press: GREEN when the pressed seat is current and ends within 1 px of the port's centre, the run
#   moved, and under Reduce Motion no frame carries more than half the travel.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"])
for key, rows in d["cells"].items():
    ctx, scene = key.split("|")
    reduce = ctx.endswith("reduce")
    for r in rows:
        if "na" in r or r.get("cell") == "error" or r.get("cell", "").endswith("errors"):
            print(f"{ctx:24} {r.get('tree'):8} {r.get('cell')}: {r.get('na') or r.get('error') or r.get('errors')}")
            continue
        share = r.get("bigShare")
        smooth = (not reduce) or r["travel"] <= 0.5 or (share is not None and share <= 0.5)
        if scene == "hold":
            if r["tree"] == "base3":
                ok = r["selected"]
            else:
                ok = r["selected"] and abs(r["movedByUp"]) <= 0.5 and abs(r["pressedDelta"]) <= 1 and smooth
            print(f"{ctx:24} {r['tree']:8} {r['cell']:16} {'GREEN' if ok else 'RED':5} pressed {r['pressed']} (cut {r['cutBy']}) held {r['heldMs']} ms, moved {r['movedByUp']} px by the up, under the pointer at the up {r['underAtUp']}, click on {r['clicks']}, current {r['cur']}, pressed seat ends {r['pressedDelta']}, first move {r['firstMoveAfterUp']} ms after the up, travel {r['travel']} big {r['bigStep']} ({share}) frames {r['moving']} {r['ms']} ms")
        else:
            end = r.get("endDelta")
            ok = end is not None and abs(end) <= 1 and r["travel"] > 0.5 and smooth and r.get("cur") == r.get("pressed", r.get("cur"))
            extra = f" pressed {r['pressed']} cut {r['cutBy']} cur {r['cur']}" if scene == "press" else ""
            print(f"{ctx:24} {r['tree']:8} {r['cell']:16} {'GREEN' if ok else 'MISS':5} end {end} travel {r['travel']} big {r['bigStep']} ({share}) frames {r['moving']} {r['ms']} ms warns {r['warns']}{extra}")
