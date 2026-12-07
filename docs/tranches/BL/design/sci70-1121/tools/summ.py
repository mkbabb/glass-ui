# summ.py <readings.json>...: one line per witness read.
import json, sys
def st(x):
    if not x: return x
    return ",".join(k for k, v in x.items() if v is True) + " " + " ".join(x.get("log", []))
for f in sys.argv[1:]:
    d = json.load(open(f))
    print("####", f, d["engine"], d.get("version"))
    for b, v in d["branches"].items():
        for cell, r in v.items():
            if isinstance(r, dict) and "error" in r and len(r) == 1:
                print(b, cell, "ERROR", r["error"][:300]); continue
            if cell == "tabs":
                for k, x in r.items(): print(b, "tabs", k, x["coarse"], x["floor"], x["fontSize"])
            elif cell == "escape":
                for k, x in r.items():
                    if "error" in x: print(b, "esc", k, "ERROR", x["error"][:160]); continue
                    print(b, "esc", f"{k:14}", "before:", st(x["before"]), "| after:", st(x["after"]), "| 2nd:", st(x["second"]) if x["second"] else "-", "|", len(x["layers"]), "layers")
            elif cell == "slider":
                print(b, "slider coarse=", r["coarse"])
                for t in r["thumbs"]:
                    hits = " ".join(f"{k}:{v}" for k, v in t["hit"].items())
                    print(b, "  thumb", t["w"], t["i"], t["painted"], "box", t["box"], "after", t["after"]["l"], t["after"]["r"], t["after"]["t"], t["after"]["b"], "|", hits)
                for k, x in r["taps"].items(): print(b, "  tap", k, x)
                print(b, "  between", r["between"])
                for t in r["dock"]:
                    hits = " ".join(f"{k}:{v}" for k, v in t["hit"].items() if k in ("-18,0", "18,0", "0,-20", "0,20"))
                    print(b, "  dock-thumb", t["w"], t["i"], t["painted"], "box", t["box"], "|", hits)
            elif cell == "dock":
                for k, x in r.items():
                    print(b, "dock", k, "plates", x["plates"])
                    for n, y in x.items():
                        if n in ("plates", "cs"): continue
                        print(b, "   ", f"{n:28}", y)
                    print(b, "    cs.track", x["cs"]["tabs-rural"]["track"], "ind", x["cs"]["tabs-rural"]["indicator"])
                    print(b, "    cs.select", x["cs"]["select"], "switch", x["cs"]["switch"], "slider", x["cs"]["sliderTrack"])
