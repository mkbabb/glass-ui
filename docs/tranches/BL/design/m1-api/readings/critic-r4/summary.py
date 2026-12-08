"""summary.py <file.json>...: per mode, the plate cases (each leg: first-last frame, lands in frame 1, largest
step's share and frame) and the typed runs (the list's moves, biggest one-frame step, cuts, clipped frames)."""
import json, sys

for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"== {path} ({d['engine']}, {d['scheme']}, rm={d['rm']})")
    plate = d["cells"].get("plate", {})
    for label in ("r3", "cure"):
        for case, v in (plate.get(label) or {}).items():
            if "error" in v:
                print(f"  {label:4} {case:32} ERROR {v['error'][:120]}")
                continue
            legs = v["legs"]
            f1 = [k for k, x in legs.items() if x["landsF1"]]
            parts = []
            for k in ("level", "bg", "muted", "scrim"):
                x = legs[k]
                if x["first"] is None:
                    parts.append(f"{k} still")
                else:
                    parts.append(f"{k} f{x['first']}-f{x['last']} big {x['bigShare']}@f{x['bigAt']}")
            print(f"  {label:4} {case:32} f1:{','.join(f1) or '-':16} " + "; ".join(parts))
    for cell in ("shrink", "fast", "back"):
        for label, v in (d["cells"].get(cell) or {}).items():
            if v is None:
                continue
            if "error" in v:
                print(f"  {cell:6} {label:4} ERROR {v['error'][:120]}")
                continue
            h = v["listH"]
            clip = {k: x["frames"] for k, x in v["clipped"].items()}
            print(f"  {cell:6} {label:4} list {h['from']}->{h['to']} moves f{h['firstMove']}-f{h['lastMove']} min {h['min']} biggest {h['biggestStep']}@f{h['biggestAt']} cuts {len(v['cuts'])} clipped {clip or '-'} marks {[m['at'] for m in v['marks']]}")
