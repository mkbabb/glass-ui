# summarize.py <readings.json> [prefix...]: one line per cell of the round-3 probe, per tree.
#   python3 -I tools/r3/summarize.py readings/r3/chromium.json sheet: nohas:
import json, sys

r = json.load(open(sys.argv[1]))
want = tuple(sys.argv[2:])
print(r.get("engine"), r.get("version"), r["at"])
keys = list(r["cells"][r["labels"][0]].keys())
for k in keys:
    if want and not k.startswith(want):
        continue
    for lab in r["labels"]:
        v = r["cells"][lab].get(k, {})
        if "error" in v:
            print(f"{k:28} {lab:5} ERROR {v['error'][:160]}")
        elif k.startswith(("sheet:", "nohas:", "low:")):
            pick = {x: v.get(x) for x in ("dropped", "rows", "titleTop", "titleMidToCloseMid", "headerTop", "headerPadEnd", "firstTop", "firstUnderClose", "closeTakesItsPress", "handleBox", "closeSide") if v.get(x) is not None}
            print(f"{k:28} {lab:5} {pick}")
        elif k.startswith("wrap:"):
            b, s = v["before"], v["scrolled"]
            print(f"{k:28} {lab:5} rows {b['rows']} wrapTop {b['wrapTop']} rest {b['controlsUnderClose']} scrolled {s['controlsUnderClose']}")
        elif k.startswith("type:"):
            print(f"{k:28} {lab:5} {v['coarse']} {v['captions']} {v['micro']} {v['small']} {v['fields']} {v['buttonSmHeight']}")
        elif k.startswith("tabs:"):
            print(f"{k:28} {lab:5} font {round(v['font'],2)} column {v['column']} needs {v['needs']} pans {v['pans']}")
        elif "script" in k:
            print(f"{k:28} {lab:5} " + str({x: v.get(x) for x in ("model", "pressedStillInPage", "closed", "underFinger", "lifted", "waitsForLift")}))
        elif k.startswith(("hold:", "scrim:", "backdrop:", "shadow")):
            print(f"{k:28} {lab:5} pressed {v['pressed']['overflow']!r} swiped {v['swiped']['scrollY']} lifted {v['lifted']['overflow']!r} later {v['later']['overflow']!r} next {v.get('nextMoved')} public {v.get('hasPublic')}")
        elif k.startswith("events:"):
            print(f"{k:28} {lab:5} {v['swipe']} " + " ".join(f"{e['type']}@{e['t']}{'x'+str(e['n']) if e['n']>1 else ''}" for e in v["events"][:12]))
        elif k.startswith("tap:"):
            print(f"{k:28} {lab:5} before {v['before']!r} after {v['after']!r} later {v['later']!r} " + " ".join(f"{e['type']}@{e['t']}" for e in v["events"][:10]))
        else:
            print(f"{k:28} {lab:5} {v}")
