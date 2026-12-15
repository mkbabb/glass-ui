# scen12.py <scenario-name>...: MEASURE-12 part H.1 (RU-273, M15). Writes scenarios-m12/<name>.json: the scenario (from the
# newest scenarios dir that has it) with three tracks added for read12's curve on what paints: the seats' and run
# children's `background-color` (on the existing seat and kid tracks), the run's mark (`.dock-run-mark`, its radius and
# background), and each seat's glyph (`[data-glass-dock-seat] > :is(svg, img, picture)`, all, chained).
import json, os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(H, "scenarios-m12"); os.makedirs(out, exist_ok=True)
for name in sys.argv[1:]:
    src = next((os.path.join(H, d, f"{name}.json") for d in ["scenarios-m11", "scenarios-m10", "scenarios-m9", "scenarios-m6", "scenarios-m5", "scenarios-m3"] if os.path.exists(os.path.join(H, d, f"{name}.json"))), None)
    if not src: print("missing", name); continue
    d = json.load(open(src))
    dock = next((t["sel"] for t in d["track"] if t["as"] == "dock"), None)
    for t in d["track"]:
        if t["as"] in ("seat", "kid"): t.setdefault("colors", []); t["colors"] = sorted(set(t["colors"]) | {"background-color"})
    if dock and not any(t["as"] == "mark" for t in d["track"]):
        d["track"].append({"as": "mark", "sel": f"{dock} .dock-run > .dock-run-mark", "chain": True, "colors": ["background-color"]})
    if dock and not any(t["as"] == "glyph" for t in d["track"]):
        d["track"].append({"as": "glyph", "sel": f"{dock} .dock-layer--full :is(svg, img, picture)", "all": True, "chain": True})
    # every control in the open face that may paint a fill (a seat, a tab, a button, the segmented indicator), read as a
    # unit where its background paints
    if dock and not any(t["as"] == "paint" for t in d["track"]):
        d["track"].append({"as": "paint", "sel": f"{dock} .dock-layer--full :is([data-glass-dock-seat], button, .segmented-tab, .segmented-indicator, .dock-layer-tab-indicator)", "all": True, "chain": True, "colors": ["background-color"]})
    json.dump(d, open(os.path.join(out, f"{name}.json"), "w"), indent=1)
    print("wrote", name, "from", os.path.relpath(src, H))
