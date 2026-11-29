# summary.py <probe.json>: the readings of each cell, base against cure, one line each.
import json, sys
d = json.load(open(sys.argv[1]))
print("engine", d["engine"])
for t in d["trees"]:
    c = d["cells"][t]
    print("=====", t)
    if "spring" in c:
        s = c["spring"]
        print("  6 spring", {k: (v.get("clockMs"), v.get("stepIntoEndPx"), v.get("tailMax16msPx"), v.get("peakPastEndPx")) for k, v in s.items()} if "error" not in s else s)
    if "fold" in c:
        f = c["fold"]
        if "error" in f:
            print("  fold ERROR", f["error"])
        else:
            cl = f["clip"]
            print("  2 clip fold first/last/rises", cl["fold"]["first"], cl["fold"]["last"], cl["fold"]["rises"], "| open first/last/falls", cl["open"]["first"], cl["open"]["last"], cl["open"]["falls"])
            fl = f["flip"]
            print("  9 flip ms after ground: plate", fl["plate"], "word", fl["word"], "glyph", fl["glyph"], "ground", fl["ground"])
            sm = f["summary"]
            print("  10 summary swap", sm["swap"]["series"][:10], "| fill first", sm["fill"]["firstShownOpacity"], "fadeMs", sm["fill"]["fadeMs"])
    if "reduced" in c:
        r = c["reduced"]
        if "error" in r:
            print("  8 ERROR", r["error"])
        else:
            print("  8 reduced open full/sum ms", r["open"]["full"]["ms"], r["open"]["sum"]["ms"], "maxStep", r["open"]["full"]["maxStep"], "width", r["open"]["widthSteps"], "| fold", r["fold"]["full"]["ms"], r["fold"]["sum"]["ms"], r["fold"]["widthSteps"])
    if "tips" in c:
        p = c["tips"]
        if "error" in p:
            print("  11 ERROR", p["error"])
        else:
            pp = p["popover"]
            print("  11b popover inView", pp.get("inView"), "below", pp.get("below"), "endAlign", pp.get("endAlign"), "rect", pp.get("rect"))
            g = p["grace"]
            print("  11d grace two opens at", g["twoOpensAtMs"], "state", g["twoState"], "one closes at", g["oneClosesAtMs"])
    if "rail" in c:
        for k, v in c["rail"].items():
            print("  rail", k, "end", v.get("insetEnd"), "side", v.get("insetSide"), "end-side", v.get("endMinusSide"), "pad", v.get("padding"), v.get("error", ""))
    if "trace" in c and "error" not in c["trace"]:
        for k, v in c["trace"].items():
            print("  15 trace", k, "dock subtree", v["dockSubtree"], "elements restyled per insertion", v["recalcElementCounts"][:4], "sum", v["recalcElementSum"])
    if "aurora" in c:
        a = c["aurora"]
        if "error" in a:
            print("  13 ERROR", a["error"])
        else:
            print("  13 leave", [(e["kind"], e["t"], e.get("connected")) for e in a["leave"] if not e["kind"].startswith("ctx")], "| entrance first", a["entrance"]["firstOpacity"], "msToFull", a["entrance"]["msToFull"], "contexts", a["contexts"])
    if "shadow" in c:
        print("  LF-56", c["shadow"])
if len(d["trees"]) == 2 and all("geom" in d["cells"][t] for t in d["trees"]):
    g0, g1 = (d["cells"][t]["geom"] for t in d["trees"])
    for k in g0:
        a, b = g0[k], g1[k]
        diff = {f: (a[f], b[f]) for f in a if a[f] != b[f] and f != "summaryAttr"}
        print("  15 geom", k, "same" if not diff else diff)
