# Prints the witness JSON as the cells ROOT.md reads.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"], d["at"])
for label, r in d["targets"].items():
    print(f"== {label}")
    for c in r["dock"]:
        s, m = c["still"], c["moved"]
        enters = [e["t"] for e in s["events"]]
        moves = [e for e in s["events"] if e["t"] == "pointermove"]
        print(f"  dock {c['how']:6} rm={c['rm']:13} before={c['before']} scrolled={s['scrollY']} under={s['underPointer']} "
              f"enter-events={enters.count('pointerenter')}/{enters.count('mouseenter')} moves-after-scroll={len(moves)} "
              f"{[(e['sx'],e['sy'],e['mx'],e['my']) for e in moves]} OPEN-AFTER-SCROLL={s['expanded']} | "
              f"after 4px move: at30={c['at30']} open={m['expanded']} wait-from-move={m['waitFromMoveMs']}ms crashes={c['crashes']}")
    h = r["hover"]
    print(f"  hover(): open={h['expanded']} events={[(e['t'],e['mx'],e['my']) for e in h['events']][:6]}")
    if "hoverFirst" in r:
        f = r["hoverFirst"]
        print(f"  hover() as the first action: open={f['openAfterHover']} then after a 3 px move: open={f['openAfterNextMove']} events={[(e['t'],e['sx'],e['sy'],e['mx'],e['my']) for e in f['events']][:6]}")
    for c in r["still"]:
        print(f"  still rm={c['rm']:13} worst-offset={c['worstPx']}px frames={c['frames']} settling-class-seen={c['settlingSeen']}")
    for c in r["reink"]:
        print(f"  reink rm={c['rm']:13} hover={c['hover']} press={c['press']} focus={c['focus']}")
    for c in r["ink"]:
        k = c["computed"]
        print(f"  ink dark={c['dark']}: ink={k['ink']} band={k['band']} plain={k['plain']} plainband={k['plainband']} mix={k['mix']} mixband={k['mixband']}")
        print(f"      expect host={k['expect']['hostInk']} hostBand={k['expect']['hostBand']} primary={k['expect']['primary']} primaryBand={k['expect']['primaryBand']}")
        p = c["painted"]
        print("      painted " + "  ".join(f"{i}: rgb{tuple(v['rgb'])} h={v['oklch']['h']} C={v['oklch']['C']} L={v['oklch']['L']}" for i, v in p.items()) + f"  crashes={c['crashes']}")
