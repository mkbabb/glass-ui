"""summary.py <probe.json>: one block per tree and cell from tools/round3/probe.mjs."""
import json
import statistics
import sys


def rng(xs, nd=0):
    xs = [x for x in xs if x is not None]
    if not xs:
        return "-"
    lo, hi = min(xs), max(xs)
    f = (lambda v: f"{v:.{nd}f}")
    return f(lo) if f(lo) == f(hi) else f"{f(lo)} to {f(hi)}"


d = json.load(open(sys.argv[1]))
for tree, cells in d["cells"].items():
    print(f"== {d['engine']} {tree}")
    for name, c in cells.items():
        if isinstance(c, dict) and "error" in c:
            print(f"  {name}: ERROR {c['error'][:300]}")
            continue
        if name == "steady":
            by = {}
            for m in c["morphs"]:
                by.setdefault(m["busyMs"], []).append(m)
            for busy, ms in sorted(by.items()):
                fr = [x[k]["medianFrameMs"] for x in ms for k in ("open", "close") if x[k]]
                land_o = [x["open"]["plateWithinHalfPxMs"] for x in ms if x["open"]]
                land_c = [x["close"]["plateWithinHalfPxMs"] for x in ms if x["close"]]
                mo = [x[k]["morphingMs"] for x in ms for k in ("open", "close") if x[k]]
                print(f"  steady busy {busy} ms: frames {rng(fr,1)} ms; plate lands open {rng(land_o)} / close {rng(land_c)} ms (in order: {[round(v) if v else v for v in land_o]} / {[round(v) if v else v for v in land_c]}); morphing {rng(mo)} ms")
            u = c["unloaded"]
            print(f"  steady unloaded: frames {u['open']['medianFrameMs']}/{u['close']['medianFrameMs']} ms; plate lands {u['open']['plateWithinHalfPxMs']} / {u['close']['plateWithinHalfPxMs']} ms")
        elif name == "inframe":
            print(f"  inframe fired {c['fired']} steps {c['widthStepsFromReversal']} dts {c['dts']}")
        elif name in ("exit", "exitreduced", "exitlong"):
            for lane, rows in c.items():
                for which in ("dialog", "sheet"):
                    rs = [r for r in rows if r["which"] == which]
                    if not rs:
                        continue
                    print(f"  {name} {lane} {which}: clock {rs[0]['clockMs']} ms; gone {rng([r['goneMs'] for r in rs])} ms; over the clock {rng([r['overClockMs'] for r in rs])} ms; frames {rng([r['frameMs'] for r in rs],1)} ms; largest opacity step {rng([r['largestOpacityStep'] for r in rs],3)}")
        elif name == "squeeze":
            for r in c:
                a, b = r["rest"], r["focused"]
                print(f"  squeeze {r['n']} px ({r['natural']} -> {r['host']}): fits {a['fits']}, overflow {a['overflowX']}, run {a['run']}; focused: visible {b['visible']}, scrollLeft {b['scrollLeft']}, run moved {r['runMoved']}, ring cut {b['ringCutPx']} px by {b['clipper']} (rest: {a['ringCutPx']} px)")
        else:
            for k, v in c.items():
                if k == "state":
                    print(f"  {name} state {v}")
                    continue
                if v is None:
                    print(f"  {name} {k}: none")
                    continue
                s = {kk: vv for kk, vv in v.items() if kk != "series"}
                print(f"  {name} {k}: {s}")
