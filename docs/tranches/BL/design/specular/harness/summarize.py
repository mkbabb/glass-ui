# summarize.py <witness.json>: one block per ground, the numbers ROOT.md quotes.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"))
for k, g in d["grounds"].items():
    print("==", k)
    if "hover" in g:
        print("  hover-rest", {w: v["delta"] for w, v in g["hover"].items()})
    for w, f in g.get("frames", {}).items():
        print("  frames", w, {p: ("in", v["in"]["frames"], v["in"]["largest"], v["in"].get("largest60"), v["in"].get("ms"), "out", v["out"]["frames"], v["out"]["largest"], v["out"].get("largest60"), v["out"].get("ms")) for p, v in f.items()})
    for w, s in g.get("state", {}).items():
        if w == "thumb":
            print("  state thumb", s); continue
        print("  state", w, [(st, s[st]["content"][:4], s[st]["opacity"]) for st in ("rest", "hover", "press", "after")])
    if "card" in g:
        print("  card", {w: (v["ratio"], v["centralChanged"]) for w, v in g["card"].items()})
    if "pointer" in g:
        p = g["pointer"]; print("  pointer seat:", p["seatStyle"] or "(none)", "| armed:", p["armed"]["opacity"], p["armed"]["style"])
