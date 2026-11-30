# sum-try.py <crit4 json> <btnstate json>: the trial's creation cells and its state cells,
# with the cure served as "base" and the trial as "cure".
import json, sys
d = json.load(open(sys.argv[1]))
for r in d["create"]:
    if r["action"] == "show" and r["cell"] not in ("c4-vshow-held", "c4-vshow-pane", "c4-vshow-seat"): continue
    tr = [(t["name"], t["kf"], t["duration"]) for t in r["transitions"]]
    t = {"base": "cure ", "cure": "trial"}[r["tree"]]
    print(f"{t} {r['m']:5} {r['action']:5} {r['cell']:16} first={r['first'][:4]} max={r['max']} settled={r['settled']['opacity']} lift={r['pausedLift']} tr={tr}")
b = json.load(open(sys.argv[2]))
for g, v in b["grounds"].items():
    for tree in ("base", "cure"):
        x = v[tree]; t = {"base": "cure ", "cure": "trial"}[tree]; h = x["hold"]
        fi, fo = h.get("fadeIn", {}), h.get("fadeOut", {})
        on = h["on"]
        print(g, t, "held rest/hov/press/after", sorted({(on[k]["atRest"]["opacity"], on[k]["hovered"]["opacity"], on[k]["pressed"]["opacity"], on[k]["after"]["opacity"]) for k in on}),
              "fadeIn", sorted({(fi[k]["frames60"], fi[k]["largestShare60"], fi[k].get("max")) for k in fi}),
              "fadeOut", sorted({(fo[k]["frames60"], fo[k]["largestShare60"]) for k in fo}),
              "menu", (x["menu"]["open"]["frames60"], x["menu"]["open"]["largestShare60"], x["menu"]["open"]["max"], x["menu"]["close"]["largestShare60"]),
              "touch", x["touch"]["afterTap"]["opacity"], "drag", x["dragging"] if not isinstance(x["dragging"], dict) else x["dragging"].get("opacity"))
    print("heldRestDiff", v.get("heldRestDiff"))
