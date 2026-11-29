# summarize.py <crit2-*.json>: prints the critic's round-2 cells as tables.
import json, sys
for f in sys.argv[1:]:
    r = json.load(open(f))
    print("#", f, r.get("version"))
    for g, v in r["grounds"].items():
        for tree in ("base", "cure"):
            t = v[tree]
            print("==", g, tree)
            for mo in ("reduce", "no-preference"):
                for w, x in t[f"press-{mo}"].items():
                    print(f"  press {mo:13s} {w:16s} hover-rest {x['hoverMinusRest']:+6.2f} held-hover {x['heldMinusHover']:+6.2f} held-rest {x['heldMinusRest']:+6.2f} | rung {x['rest']['rung']}/{x['hover']['rung']}/{x['held']['rung']}")
            print("  step", {k: (s["delta"], s.get("offSeat")) for k, s in t["step"].items()})
            print("  dragging opacity", t["dragging"]["opacity"])
            for k in ("tabSelect", "tabDeselect", "triggerOpen", "triggerClose"):
                s = t[k]; print(f"  {k:12s} {s['from']}->{s['to']} frames {s['frames']} share {s['largestShare']} max {s['max']}")
            print("  portal away/on", t["portalAway"]["opacity"], t["portalOn"]["opacity"])
