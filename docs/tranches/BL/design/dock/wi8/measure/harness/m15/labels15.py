# labels15.py <records.json>...: the fifteenth pass, H.2 (RU-462). Checks every strip label against its own cell's fields: the
# ground it names, the shape it draws and the side the pointer is on. The strips' generator imports check() and refuses a
# frame whose label it fails; a label that names one of the three where the record holds no field for it fails too, so the
# shooter must write `ground` and `scheme`, `drawn` ({w, h, corner} of the plate, or of the button in an enlarged frame) and
# `side` (left or right of the current seat, from the two boxes). words(rec) writes the three from the fields.
#   ground  field: "warm" (figure) page; grid: the "white" grid page in light, the "dark" grid page in dark; daraksha, flat
#   shape   a corner of half the cross side: "round" where w = h, "capsule" (or "round ends") where w > h; else its corner in px
import json, re, sys
GROUND = {("field", "light"): "the warm figure page", ("field", "dark"): "the warm figure page", ("grid", "light"): "the white grid page", ("grid", "dark"): "the dark grid page", ("flat", "light"): "the flat page", ("flat", "dark"): "the flat page", ("daraksha", "light"): "daraksha's page", ("daraksha", "dark"): "daraksha's page"}
SAID = [(r"\b(warm|figure) (figure )?page\b", "field", None), (r"\bwhite grid\b", "grid", "light"), (r"\bdark grid\b", "grid", "dark"), (r"\bgrid page\b", "grid", None), (r"\bflat page\b", "flat", None), (r"\bdaraksha", "daraksha", None)]
def shape(d):
    w, h, c = d["w"], d["h"], d["corner"]
    if c >= min(w, h) / 2 - 0.5: return "round" if abs(w - h) <= 0.5 else "capsule"
    return f"{c:g} px corner"
def words(r): return ", ".join(x for x in (GROUND.get((r.get("ground"), r.get("scheme"))), {"round": "a round button", "capsule": "a capsule"}.get(shape(r["drawn"]), f"a {shape(r['drawn'])}") if r.get("drawn") else None, f"the pointer on the {r['side']}" if r.get("side") else None) if x)
def check(r):
    t = r.get("label") or ""; t = r["text"] if r.get("text") else t; bad = []
    for rx, g, s in SAID:
        if re.search(rx, t):
            if "ground" not in r: bad.append(f"it names a ground ({g}) and the cell has none")
            elif r["ground"] != g or (s and s != r.get("scheme")): bad.append(f"it says {re.search(rx, t)[0]}, the cell is {GROUND.get((r['ground'], r.get('scheme')))}")
            break
    else:
        if r.get("ground") and r["ground"] != "field": bad.append(f"it names no ground, the cell is {GROUND.get((r['ground'], r.get('scheme')))}")
    m = re.search(r"\b(round|capsule|round ends|(?:a|an) (\d+) px corner)\b", re.sub(r"round button in its|round face|the dock's capsule|the capsule's|in its capsule", "", t))
    if m:
        d = r.get("drawn") or r.get("corner")
        if not d: bad.append(f"it names a shape ({m[0]}) and the cell has none")
        elif m[2] and f"{int(m[2])} px corner" != shape(d) and not (d["corner"] == int(m[2])): bad.append(f"it says {m[0]}, the cell draws {shape(d)}")
        elif not m[2] and shape(d) not in ("round", "capsule"): bad.append(f"it says {m[0]}, the cell draws a {shape(d)}")
        elif m[0] == "round" and shape(d) != "round" : bad.append(f"it says round, the cell draws a {shape(d)}")
    m = re.search(r"\b(left|right)( side| of| neighbour)", t)
    if m and r.get("side") != m[1]: bad.append(f"it says {m[1]}, the cell's pointer is on {r.get('side') or 'no recorded side'}")
    if re.search(r"the pointer on (?!it\b)", t) and "side" not in r: bad.append("it names a hovered button and the cell records no side")
    if re.search(r"top to bottom", t): bad.append("it says top to bottom, the strip runs left to right")
    return bad
if __name__ == "__main__":
    n = k = 0
    for f in sys.argv[1:]:
        for r in json.load(open(f)):
            if not (r.get("label") and r.get("file")): continue
            n += 1; b = check(r); k += bool(b)
            if b: print(f"{r.get('set')} {r['file'].rsplit('/', 1)[-1]} ({r.get('scheme')}): " + "; ".join(b))
    print(f"{n} labels, {k} refused")
