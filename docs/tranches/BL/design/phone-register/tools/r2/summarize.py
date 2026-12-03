# summarize.py <readings.json>: one line per cell of the round-2 probe, base and cure.
#   python3 -I tools/r2/summarize.py readings/r2/webkit.json
import json, sys

r = json.load(open(sys.argv[1]))
print(r.get("engine"), r.get("version"), r["at"])
for lab in ("base", "cure"):
    print("==", lab)
    for k, v in r["cells"][lab].items():
        if "error" in v:
            print(k, "ERROR", v["error"][:200])
        elif k.startswith("sheet:"):
            print(k, {x: v.get(x) for x in ("rows", "titleTop", "titleMidToCloseMid", "headerTop", "headerPadEnd", "firstTop", "firstClearsClose", "closeBox", "closeTakesItsPress", "handleBox")})
        elif k.startswith("drag:"):
            print(k, v["target"], v["after"]["detent"], v["dragged"])
        elif k.startswith("type:"):
            print(k, v["coarse"], v["captions"], v["micro"], v["small"], v["fields"], v["buttonSmHeight"])
        elif "script" in k:
            print(k, {x: v.get(x) for x in ("held", "pressedOn", "pressedStillInPage", "closed", "underFinger", "lifted", "waitsForLift")})
        elif k.startswith(("hold:", "scrim:", "backdrop:")):
            print(k, "pressed", v["pressed"]["overflow"], "swiped", v["swiped"]["scrollY"], v["swiped"]["overflow"], "lifted", v["lifted"]["overflow"], "later", v["later"]["overflow"], "next", v.get("nextMoves"))
        else:
            print(k, v)
