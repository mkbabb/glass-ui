# Prints round 2's dock witness JSON as the cells ROOT.md reads.
import json, sys

d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"], d["at"])


def after(c):
    m = c["afterMove"]
    return f"under={c['under']} OPEN-WITH-NO-MOVE={c['openWithNoMove']} | 4px move: at30={m['at30']} open={m['open']} wait={m['waitFromMoveMs']}ms"


for label, r in d["targets"].items():
    print(f"== {label}")
    for c in r.get("scroll", []):
        moves = [(e["sx"], e["sy"], e["mx"], e["my"]) for e in c["events"] if e["t"] == "pointermove"]
        print(f"  scroll {c['how']:6} rm={c['rm']:13} {after(c)} still-moves={moves} errors={c['errors']}")
    f = r.get("flick")
    if f: print(f"  flick: OPEN-AFTER-ONE-MOVE={f['openAfterOneMove']} wait-from-enter={f['waitFromEnterMs']}ms events={[e['t'] for e in f['events']]}")
    for k in ("hover", "hoverFirst"):
        h = r.get(k)
        if h: print(f"  {k}: open={h['openAfterHover']} then after a 3 px move: {h['openAfterNextMove']}")
    i = r.get("iframe")
    if i: print(f"  iframe: {after(i)} events={[e['t'] for e in i['events']]}")
    g = r.get("drag")
    if g: print(f"  drag {g['drag']}: {after(g)} events={[e['t'] for e in g['events']]}")
    s = r.get("synthetic")
    if s: print(f"  synthetic (the visual spec's dispatch): open after the script enter={s['openAfterEnter']}, after the script move={s['openAfterMove']} errors={s['errors']}")
