# digest.py <main-*.json>...: the static dock (per tree, scheme and ink: the segmented track and the
# Select trigger on the plate, the selected segment on its track, the trigger's backdrop-filter) and
# Escape (per tree and case: what stayed open after one Escape and whether the page heard it marked).
import json, sys
def st(x):
    return ",".join(k for k, v in x.items() if v is True) + " " + " ".join(x.get("log", []))
for f in sys.argv[1:]:
    d = json.load(open(f))
    print("##", f.split("/")[-1], d["engine"])
    for b, v in d["branches"].items():
        for k, x in v.get("dock", {}).items():
            t = x["tabs-show.track"]; s = x["select"]
            print(f"{b:6} dock {k:14} track {t['hex']} {t['onPlate']:.3f} | trigger {s['hex']} {s['onPlate']:.3f} | segment on track {x['tabs-show.indicatorOnTrack']:.3f} | hover {x['select.hover']['onPlate']:.3f} | trigger filter {x['cs']['select']['bf']} | slider {x['slider-one.track']['onPlate']:.3f}")
        for k, x in v.get("escape", {}).items():
            if "error" in x: print(f"{b:6} esc {k:14} ERROR {x['error'][:120]}"); continue
            print(f"{b:6} esc {k:14} after: {st(x['after']):34} 2nd: {st(x['second']) if x['second'] else '-'}")
