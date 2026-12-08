"""sum2.py <probe2.json>...: the round-2 cells, one line each, with a verdict per cure cell.

GREEN: the cell holds on that tree; MISS: it does not. A cell on the base reads the same
predicate, so a base MISS is the red the brief asks for. Verdicts:
- caps: the current seat within 1 px of the middle; at the first seat the leading cap and
  clip are round (0), at the last the trailing pair, mid-run both cut (1). Under Reduce
  Motion no cap runs (the plate rests at its corner), so only the centring is read.
- narrow: the current seat within 1 px; each neighbour shows at least 10 px; every swipe or
  wheel rests a seat within 1 px with the snap handed back.
- nocur: three loads and an open from folded rest at the same offset, the first seat within
  1 px of the middle.
- wrap: opens at 0 with the leading cap round, and 30 px along it is cut (the caps only
  where they run).
- fitresize, resize2, vfit: at every step the current seat within 1 px while the run
  scrolls (a run that fits has no centre to hold), and no page error.
- grow: the run that starts to scroll keeps its current (first) seat centred; n/a where
  it still fits.
- exchange: the followed seat ends within 1 px.
- errors: any page error in a scene.
"""
import json
import sys


def g(ok):
    return "GREEN" if ok else "MISS"


def ends(caps, vertical):
    a = "block" if vertical else "inline"
    return (caps.get(f"cap-{a}-start"), caps.get(f"cap-{a}-end"), caps.get(f"clip-{a}-start"), caps.get(f"clip-{a}-end"))


def main():
    tally = {}
    scenes = {}
    for path in sys.argv[1:]:
        d = json.load(open(path))
        print(f"## {path} ({d['engine']} {d['version']})")
        for key, rows in d["cells"].items():
            tree, ctx, scene = key.split("|")
            for r in rows:
                cell = r.get("cell")
                v = None
                if cell == "error":
                    line = f"ERROR {r['error'][:160]}"
                    v = False
                elif cell == "errors":
                    line = f"page errors {r['errors']}"
                    v = False
                elif scene in ("caps", "vcaps", "rcaps"):
                    lead, trail, clead, ctrail = ends(r["caps"], scene == "vcaps")
                    k = cell.split("cur")[1]
                    delta = r["delta"]
                    if lead is None and trail is None:
                        # Under Reduce Motion the plate rests at its corner: no cap runs.
                        capok = True
                    elif k == "1":
                        capok = lead == 0 and clead == 0
                    elif int(k) >= 10:
                        capok = trail == 0 and ctrail == 0
                    else:
                        capok = lead == 1 and trail == 1
                    v = delta is not None and abs(delta) <= 1 and capok
                    line = f"{cell} delta {delta} caps lead {lead}/{clead} trail {trail}/{ctrail} pos {r['pos']} of {r['max']} curLen {r['curLen']}"
                elif scene == "narrow":
                    sw = r.get("swipes") or []
                    swok = all(s["delta"] is not None and abs(s["delta"]) <= 1 and not s["snap"] for s in sw)
                    peek = (r["before"] is None or r["before"] >= 10) and (r["after"] is None or r["after"] >= 10)
                    v = abs(r["delta"]) <= 1 and peek and swok
                    sws = " ".join(f"{s['dist']}:{s['delta']}" for s in sw)
                    line = f"{cell} port {r['port']} cur {r['curLen']} shows {r['curShows']} before {r['before']} after {r['after']} delta {r['delta']} swipes [{sws}]"
                elif scene == "nocur3":
                    line = f"{cell} pos {r['pos']} firstDelta {r['firstDelta']}"
                    v = abs(r["firstDelta"]) <= 1
                elif scene == "wrap":
                    lead = r["caps"].get("cap-inline-start")
                    along = r["along"]["caps"].get("cap-inline-start")
                    v = r["pos"] == 0 and (lead is None or (lead == 0 and (along or 0) > 0))
                    line = f"{cell} pos {r['pos']} of {r['max']} lead {lead}, at 30 px lead {along} room '{r['room']}'"
                elif scene in ("fitresize", "resize2", "vfit"):
                    ok = True
                    parts = []
                    for s in r["out"]:
                        held = s["fits"] or (s["delta"] is not None and abs(s["delta"]) <= 1)
                        ok = ok and held and not s["errors"]
                        parts.append(f"{s['size']}:{'fit' if s['fits'] else s['delta']}{' ERR' if s['errors'] else ''}")
                    v = ok
                    line = f"{cell} " + " ".join(parts)
                elif scene == "grow":
                    # A run that still fits after the growth has no centre to hold.
                    v = None if r["fitsAfter"] else abs(r["curDelta"]) <= 1
                    line = f"grow fits {r['fitsBefore']}->{r['fitsAfter']} curDelta {r['curDeltaBefore']}->{r['curDelta']} firstSeatBigStep {r['firstSeatBigStep']}"
                elif scene == "exchange":
                    v = abs(r["endDelta"]) <= 1
                    line = f"{cell} endDelta {r['endDelta']} span {r['span']} bigStep {r['bigStep']} leavingLenStep {r['leavingLenStep']}"
                else:
                    line = json.dumps(r)[:200]
                verdict = "" if v is None else g(v)
                tally.setdefault((tree, verdict), 0)
                tally[(tree, verdict)] += 1
                scenes.setdefault((scene if cell not in ("error", "errors") else cell, tree, verdict), 0)
                scenes[(scene if cell not in ("error", "errors") else cell, tree, verdict)] += 1
                print(f"{tree:6} {ctx:22} {verdict:5} {line}")
    print("## by scene")
    for (scene, tree, verdict), n in sorted(scenes.items()):
        print(f"{scene} {tree} {verdict or 'n/a'} {n}")
    print("## tally")
    for (tree, verdict), n in sorted(tally.items()):
        print(f"{tree} {verdict or 'n/a'} {n}")


main()
