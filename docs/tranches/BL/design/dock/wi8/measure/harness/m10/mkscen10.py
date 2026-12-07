# mkscen10.py: MEASURE-10 part H5 (RU-147, RU-149). Writes scenarios-m10/: the seat-set and words scenarios with each
# seat's ink tracked (`glyph`: every glyph and word inside a seat, a Select trigger's bare value span included (H5,
# 2026-12-07: SelectValue renders an unclassed span, so s6-words could not bite), the leaving face's included; `mark`: the run's mark,
# the current seat's fill), and p10-curword-fine, a current seat whose word changes (w-curword), in p6-words-fine's form.
# H7: p10-edge-fine and p10-edge-390, p3-fold-wide-dark's steps on the demo's start-aligned dock (`/?c=dock`,
# dock-h-closed), for WebKit's edge jump (RU-148) and hard cell 3 (RU-145).
# H8: p10-kfedge-fine, w-kfedge (keyframes's transport in the edge recipe), Play tracked as `play`, open by hover and
# fold by a press outside (RU-144: Play 0 px); p10-seatset184-fine and -coarse, w-seatset184's route dropping four seats
# and back (RU-161, the largest named change).
import json, os, copy
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(H, "scenarios-m10"); os.makedirs(OUT, exist_ok=True)
def ink(sc, tid):
    sc = copy.deepcopy(sc)
    sc["track"] += [
        # a seat's words: `.dock-word`, and any leaf span (a DockTrigger's SelectValue renders a bare span, RU-149's word)
        {"as": "glyph", "sel": f"[data-testid={tid}] [data-glass-dock-seat] svg, [data-testid={tid}] [data-glass-dock-seat] .dock-word, [data-testid={tid}] [data-glass-dock-seat] span:not(:has(*)), [data-testid={tid}] [data-dock-leaving] svg, [data-testid={tid}] [data-dock-leaving] .dock-word, [data-testid={tid}] [data-dock-leaving] span:not(:has(*))", "all": True, "chain": True, "stable": True, "colors": ["color"]},
        {"as": "mark", "sel": f"[data-testid={tid}] .dock-run-mark", "chain": True, "colors": ["background-color"]},
    ]
    return sc
for name, d, tid in [("p3-seatset-fine", "scenarios-m3", "w-seatset"), ("p3-seatset-coarse", "scenarios-m3", "w-seatset"), ("p3-seatset-rm", "scenarios-m3", "w-seatset"), ("p6-words-fine", "scenarios-m6", "w-words")]:
    sc = ink(json.load(open(os.path.join(H, d, name + ".json"))), tid)
    json.dump(sc, open(os.path.join(OUT, name + ".json"), "w"), indent=1)
w = json.load(open(os.path.join(H, "scenarios-m6", "p6-words-fine.json")))
s = json.dumps(w).replace("w-words-longer", "w-curword-longer").replace("w-words", "w-curword")
c = ink(json.loads(s), "w-curword"); c["name"] = "p10-curword-fine"
json.dump(c, open(os.path.join(OUT, "p10-curword-fine.json"), "w"), indent=1)
# H7: the demo's start-aligned dock in p3-fold-wide-dark's steps
ABOUT_EDGE = "MEASURE-10 H7/H8 (RU-145 hard cell 3, RU-148): dock-frames' harness dock (?c=dock, dock-h-closed: a start-aligned pill, folded, a persistent Home seat), hover-opened and folded by a press outside; its fixed (left) edge read per row"
fw = json.load(open(os.path.join(H, "scenarios-m3", "p3-fold-wide-dark.json")))
for name, cell in [("p10-edge-fine", {"tag": "1440-fine-light", "w": 1440, "h": 900, "pointer": "fine", "scheme": "light"}), ("p10-edge-390", {"tag": "390-fine-light", "w": 390, "h": 844, "pointer": "fine", "scheme": "light"})]:
    e = json.loads(json.dumps(fw).replace("w-wide", "dock-h-closed"))
    e["name"], e["url"], e["cells"] = name, "/?c=dock", [cell]
    e = {"about": ABOUT_EDGE, **e}
    json.dump(e, open(os.path.join(OUT, name + ".json"), "w"), indent=1)
# H8: keyframes's transport in the edge recipe, Play tracked
pf = json.load(open(os.path.join(H, "scenarios-m9", "p9-persist-fine.json")))
k = json.loads(json.dumps(pf).replace("w-persist", "w-kfedge"))
k["name"], k["url"] = "p10-kfedge-fine", "/?c=dock-wi8&cell=w-kfedge"
k["track"].append({"as": "play", "sel": "[data-testid=w-kfedge-play]", "chain": True})
json.dump(k, open(os.path.join(OUT, "p10-kfedge-fine.json"), "w"), indent=1)
# H8: the seat-set glide widened to 184 px (w-seatset184: nine seats, the route drops four)
ss = json.load(open(os.path.join(OUT, "p3-seatset-fine.json")))
for name, src in [("p10-seatset184-fine", "p3-seatset-fine"), ("p10-seatset184-coarse", "p3-seatset-coarse")]:
    b = json.load(open(os.path.join(OUT, src + ".json")))
    t = json.loads(json.dumps(b).replace("w-seatset-route", "w-seatset184-route").replace("[data-testid=w-seatset]", "[data-testid=w-seatset184]").replace("w-seatset ", "w-seatset184 "))
    t["name"], t["url"], t["ready"] = name, "/?c=dock-wi8&cell=w-seatset184", "[data-testid=w-seatset184]"
    t["track"] = [x for x in t["track"] if x["as"] != "extra"]
    st = [x for x in t["steps"] if not (x.get("do") == "eval" and "w-seatset-add" in x.get("js", ""))]
    out, skip = [], False
    for x in st:
        if x.get("do") == "mark" and x.get("name") in ("add", "remove"): skip = True; continue
        if x.get("do") == "mark": skip = False
        if skip: continue
        out.append(x)
    out += [{"do": "mark", "name": "route-back"}, {"do": "eval", "js": "document.querySelector('[data-testid=w-seatset184-route]').click()"}, {"do": "settle", "quietMs": 400, "maxMs": 3000}]
    t["steps"] = out
    json.dump(t, open(os.path.join(OUT, name + ".json"), "w"), indent=1)
print("wrote", sorted(os.listdir(OUT)))
