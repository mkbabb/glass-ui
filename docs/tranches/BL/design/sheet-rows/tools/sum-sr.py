# sum-sr.py <readings.json>: the witness page's cells as tables, one line per cell.
#   python3 -I tools/sum-sr.py readings/sr-chromium.json
import json
import sys

d = json.load(open(sys.argv[1]))


def late(v):
    """The hold after the close, where the cell read it: when it went, and what stayed."""
    if "letGoAt" not in v:
        return ""
    return (f"; after the close root {v['closedRoot']!r} at 800 ms, let go at {v['letGoAt']} ms, "
            f"at the end root {v['lateRoot']!r}, sheet {'in' if v['lateMounted'] else 'out'}, "
            f"scrim {'in' if v['lateScrim'] else 'out'}")
print(f"{d['engine']} {d['version']}: {len(d['cells'])} cells")
for key, v in d["cells"].items():
    if "error" in v:
        print(f"{key}: ERROR {v['error']}")
        continue
    group = key.split(":")[0]
    if group == "head":
        print(
            f"{key}: clear pressed {v['clearPressed']} (sheet moved {v['clearMoved']}); "
            f"title drag {v['titleMoved']} px to {v['titleDetent']}; grip drag {v['gripMoved']} px "
            f"to {v['gripDetent']}; close {'closed' if v['closed'] else 'OPEN'}; hits {v['hits']}"
        )
    elif group == "wheel":
        spots = "; ".join(
            f"{name} {s['page']:+g}" + (f" (list {s['list']:+g}{', fits' if s['fits'] else ''})" if s.get("list") else "")
            for name, s in v["spots"].items()
        )
        print(f"{key}: root {v['root']!r}, closed root {v['closedRoot']!r}, unmounted {not v['mounted']}: {spots}")
    elif group == "swipe":
        spots = "; ".join(f"{name} {s['page']:+g} (held {s['held']!r}, sheet {s['sheetMoved']:+g})" for name, s in v["spots"].items())
        print(f"{key}: root {v['root']!r}: {spots}" + late(v))
    elif group == "script":
        spots = "; ".join(f"{name} on {s['hit']}: held {s['held']!r}, cancelled {s['cancelled']}" for name, s in v["spots"].items())
        print(f"{key}: {spots}; closed root {v['closedRoot']!r}" + late(v))
    elif group == "close":
        print(
            f"{key}: height {v['h0']} at the close, least {v['hMinShown']} on screen, largest one-frame change "
            f"{v['hMaxStep']}; {v['shownFrames']} frames on screen, the last at {v['lastShownAt']} ms "
            f"(top {v['lastShownTop']}); gone at {v['goneAt']} ms"
        )
