# films.py <readings.json>: the plain sheets' close (row 187), the clocks (open to rest, close to
# gone), the creep at 4x (row 182) and Home Assistant's sheet, from their per-frame films.
import json, sys
def g(r, k): return [f for f in r["frames"]]
for r in json.load(open(sys.argv[1])):
    if r.get("error"): continue
    grp, name, lab = r["group"], r.get("name", r.get("s")), r["label"]
    fr = r.get("frames")
    if grp == "plain":
        live = [f for f in fr if not f.get("gone")]
        hs = sorted({f["h"] for f in live}); ws = sorted({f["w"] for f in live})
        gone = next((f["t"] for f in fr if f.get("gone")), None)
        steps = [round(max(abs(b["top"] - a["top"]), abs(b["left"] - a["left"])), 2) for a, b in zip(live, live[1:])]
        print(f"{lab} plain:{name}: heights {hs[:3]}..{hs[-3:]} ({len(hs)} values), widths {ws[:3]}..{ws[-3:]} ({len(ws)} values), gone at {gone} ms, largest step {max(steps) if steps else 0} px, last live {live[-1]}")
    elif grp == "clocks":
        m = {x["what"]: x["t"] for x in r["marks"]}
        live = [f for f in fr if not f.get("gone")]
        key = "left" if name == "plainside" else "top"
        rest = [f for f in live if f["t"] < m["escape"]][-1][key]
        at_rest = next((f["t"] for f in live if f["t"] > m["open"] and abs(f[key] - rest) < 0.5 and f["t"] < m["escape"]), None)
        first = next((f["t"] for f in live if f["t"] > m["open"]), None)
        gone = next((f["t"] for f in fr if f["t"] > m["escape"] and f.get("gone")), None)
        print(f"{lab} clocks:{name}: first frame {first and round(first - m['open'])} ms after the open, at rest {at_rest and round(at_rest - m['open'])} ms; gone {gone and round(gone - m['escape'])} ms after Escape")
    elif grp == "creep":
        key = "left" if name == "plainside" else "top"
        live = [f for f in fr if not f.get("gone")]
        rest = live[-1][key]
        ext = min(f[key] for f in live)
        over = round(rest - ext, 2)
        backs = [(round(f["t"]), f[key]) for f in live if f[key] < rest - 0.5]
        ints = [round(b["t"] - a["t"], 1) for a, b in zip(fr, fr[1:])]
        print(f"{lab} creep:{name} at 4x: rest {rest}, furthest {ext} (past rest by {over} px), frames past rest {backs[:6]}, frame intervals max {max(ints)} median {sorted(ints)[len(ints)//2]}")
    elif grp == "ha":
        m = {x["what"]: x["t"] for x in r["marks"]}
        live = [f for f in fr if not f.get("gone")]
        steps = [(round(b["t"]), round(abs(b["top"] - a["top"]), 2)) for a, b in zip(live, live[1:])]
        big = sorted(steps, key=lambda s: -s[1])[:5]
        gone = next((f["t"] for f in fr if f["t"] > m["escape"] and f.get("gone")), None)
        last = [f for f in live if f["t"] > m["escape"]][-1] if any(f["t"] > m["escape"] for f in live) else None
        drag_rest = [f for f in live if f["t"] < m["escape"]][-1]
        print(f"{lab} ha: marks {m}; largest steps {big}; rest after the drag {drag_rest}; last frame before gone {last}; gone {gone and round(gone - m['escape'])} ms after Escape")
