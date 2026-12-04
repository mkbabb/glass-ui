# sum.py <readings.json>...: one line per reading of the round 2 probe.
import json, sys
def s(x): return json.dumps(x, separators=(",", ":"))
for f in sys.argv[1:]:
    print("==", f.split("/")[-1])
    for r in json.load(open(f)):
        c = r["cell"]; k = f'{r["label"]:4} {r.get("scheme","")[:1]} {r.get("motion","")[:3]:3} {c:8}'
        if "error" in r: print(k, "ERROR", r["error"][:160]); continue
        if c in ("ink", "vert"):
            p = r.get("painted", {})
            print(k, "held", r["heldFrames"], "/", r["frames"], "| rest", r["rest"], "| held", r["heldInk"], "| afterEq", r["afterEqualsRest"], "| between", r["between"], "| in", r["stepIn"], "out", r["stepOut"], "| tf", r["transforms"], "| endHeld", r["maxEndOffHeld"], "endAll", r["maxEndOffAll"], "cross", r["maxCrossOff"], "| paint dHeld", p.get("dHeld"), "dAfter", p.get("dAfter"))
        elif c == "seam":
            print(k, "seam rest", r["rest"]["seam"], "held", r["held"]["seam"], "after", r["after"]["seam"], "| held fill", r["held"]["fillPaint"], "thumb", r["held"]["thumbPaint"], "| held thumb bg", r["held"]["thumb"])
        elif c == "seamfilm":
            print(k, "frames", r["frames"], "held", r["heldFrames"], "| seam max all", r["seamMaxAll"], "held", r["seamMaxHeld"], "rest", r["seamRest"], "after", r["seamAfter"], "| fill in/out", r["fill"]["stepIn"], r["fill"]["stepOut"], "btw", r["fill"]["between"], "| thumb in/out", r["thumb"]["stepIn"], r["thumb"]["stepOut"], "btw", r["thumb"]["between"], "| afterEq", r["fill"]["afterEqualsRest"], r["thumb"]["afterEqualsRest"], "| parse", r["canvasParsesOklab"])
        elif c == "thumbs":
            print(k, " | ".join(f'{n}: rest {r[n]["rest"]["paint"]} held {r[n]["held"]["paint"]} dHeld {r[n]["dHeld"]} dAfter {r[n]["dAfter"]} heldflag {r[n]["held"]["held"]}' for n in ("p", "v", "g")))
        elif c == "range":
            print(k, " | ".join(f'end{e["end"]}: held {e["heldFrames"]} rest {e["rest"]} -> {e["heldInk"]} afterEq {e["afterEqualsRest"]} tf {e["transforms"]}' for e in r["ends"]))
        elif c == "disabled":
            print(k, "d", s(r["d"]), "| m", s(r["m"]))
        elif c == "right":
            print(k, "held", r["heldFrames"], "runs", s(r["runs"]), "afterEq", r["afterEqualsRest"], "log", s(r["log"]))
        elif c == "ctrl":
            print(k, "rest", r["rest"]["held"], "down", r["down"]["held"], s(r["down"]["ink"]), "at500", r["at500"]["held"], "inkBack", r["inkBack"], "ev", " ".join(r["events"]))
        elif c == "tint":
            print(k, "clock", r["clock"], "between", r["between"], r["first"], "->", r["last"])
        elif c == "touch":
            print(k, "swipe", s(r.get("swipe")), "| tap", s(r.get("tap")), "| slide", s(r.get("slide")))
        elif c == "forced":
            print(k, "rest", r["rest"], "held", r["held"], "after", r["after"], "thumbHeld", r["thumbHeld"], "painted", r["painted"])
        elif c == "mixink":
            print(k, "crashed", r["crashed"], "|", " | ".join(f"{n}: {s(r.get(n))}" for n in ("p", "v", "r")))
        elif c == "dthumb":
            print(k, s(r))
