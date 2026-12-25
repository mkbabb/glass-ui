# tog15m.py <ink9.json>...: MEASURE-15 part M, the theme toggle's face at the build's own step (RU-393 as amended M13-2):
# m14/toggle14.py's read of m9/ink9.mjs's icons (the toggle's glyph is its one unnamed `svg`) with no step written, per
# engine and scheme the lowest reading over nav, chrome and rail on each ground, rest and open; 3:1 is the bound.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f)); eng = "webkit" if ".webkit." in f else "chromium"; rows = {}
    for c in d["cells"]:
        for x in c.get("all", []):
            if x.get("kind") == "icon" and x.get("text") == "svg": rows.setdefault(c["scheme"], []).append((x["cr"], c["page"], c["ground"], c.get("posture")))
    for sch, v in sorted(rows.items()):
        lo = min(v); per = {}
        for cr, pg, gr, po in v: per[pg] = min(per.get(pg, 99), cr)
        under = sum(1 for x in v if x[0] < 3)
        print(f"{eng} {sch}: lowest {lo[0]} ({lo[1]}, {lo[2]}, {lo[3]}); by dock {', '.join(f'{p} {c}' for p, c in sorted(per.items()))}; {under} of {len(v)} under 3:1 -> {'3:1 or more' if not under else 'UNDER 3:1'}")
