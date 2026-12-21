# toggle14.py <ink9.json>...: MEASURE-14 part H.4 (RU-393 as amended M13-2): the theme toggle's face on nav, chrome and
# rail, per scheme, read from m9/ink9.mjs's icons (the toggle's glyph is its one unnamed `svg`, the icon ink9 names "svg")
# at each lightness step of its own ramp (m14/toggle/step<k>.css: light amber, dark indigo); per step and scheme the lowest
# reading over the docks and grounds (rest and open), and the nearest step at which every one reads 3:1.
import json, sys, re, os
rows = {}
for f in sys.argv[1:]:
    d = json.load(open(f)); k = re.search(r"tog(\d)", f).group(1)
    for c in d["cells"]:
        for x in c.get("all", []):
            if x.get("kind") == "icon" and x.get("text") == "svg":
                rows.setdefault((int(k), c["scheme"]), []).append((x["cr"], c["page"], c["ground"], c.get("posture")))
steps = {0: ("0.530", "0.718"), 1: ("0.49", "0.76"), 2: ("0.45", "0.80"), 3: ("0.41", "0.84"), 4: ("0.37", "0.88")}
for sch in ("light", "dark"):
    print(f"{sch} (the face's lightness on {'amber, --section-color-5' if sch == 'light' else 'indigo, --section-color-2'}'s hue and chroma):")
    first = None
    for k in sorted({k for k, s in rows if s == sch}):
        v = rows[(k, sch)]; lo = min(v)
        per = {}
        for cr, pg, gr, po in v: per[pg] = min(per.get(pg, 99), cr)
        ok = lo[0] >= 3
        if ok and first is None: first = k
        print(f"   step {k} (L {steps[k][0 if sch == 'light' else 1]}{', today' if k == 0 else ''}): lowest {lo[0]} ({lo[1]} {lo[2]} {lo[3]}); by dock {', '.join(f'{p} {c}' for p, c in sorted(per.items()))} -> {'3:1 or more' if ok else 'UNDER 3:1'} over {len(v)} readings")
    print(f"   the nearest step at 3:1 on every dock: {('step ' + str(first) + ', L ' + steps[first][0 if sch == 'light' else 1]) if first is not None else 'none of the steps read'}")
