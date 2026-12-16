#!/usr/bin/env python3
"""table.py <readings/glide-<engine>.json>...: R-13's cells as markdown, one table per
engine: each cell's green count by state over 60 and 120 Hz, light and dark, with and
without Reduce Motion, then the readings at 60 and 120 Hz in light (dark reads the same
frames; the table says where it does not)."""
import json, sys
from collections import defaultdict

CELL = {"set": "(a) set", "stream": "(b) stream / (e) from rest", "display": "(c) display rate",
        "linked": "(d) linked drag", "presets": "(f) presets 50 ms apart"}

def key(r):
    return (r["cell"], r["state"], r["hz"], r["reduced"])

for path in sys.argv[1:]:
    rows = json.load(open(path))
    eng = rows[0]["engine"]
    states = sorted({r["state"] for r in rows}, key=["stack", "cure", "shape", "cure2", "shape2", "cure3", "shape3"].index)
    print(f"\n#### {eng}: green of runs (60 and 120 Hz x light and dark x motion and Reduce Motion)\n")
    print("| Cell | " + " | ".join(states) + " |")
    print("|---|" + "---|" * len(states))
    for c in CELL:
        cnt = defaultdict(lambda: [0, 0])
        for r in rows:
            if r["cell"] != c:
                continue
            cnt[r["state"]][1] += 1
            cnt[r["state"]][0] += 1 if r["pass"] else 0
            if c == "stream":
                cnt[r["state"] + "b"][1] += 1; cnt[r["state"] + "b"][0] += 1 if r.get("passB") else 0
                cnt[r["state"] + "e"][1] += 1; cnt[r["state"] + "e"][0] += 1 if r.get("passE") else 0
        if c == "stream":
            print(f"| (b) stream | " + " | ".join(f"{cnt[s+'b'][0]}/{cnt[s+'b'][1]}" for s in states) + " |")
            print(f"| (e) from rest | " + " | ".join(f"{cnt[s+'e'][0]}/{cnt[s+'e'][1]}" for s in states) + " |")
        else:
            print(f"| {CELL[c]} | " + " | ".join(f"{cnt[s][0]}/{cnt[s][1]}" for s in states) + " |")
    # theme agreement
    by = defaultdict(dict)
    for r in rows:
        by[key(r)][r["theme"]] = json.dumps(r.get("reading"), sort_keys=True)
    differ = [k for k, v in by.items() if len(set(v.values())) > 1]
    print(f"\nLight and dark readings differ in {len(differ)} of {len(by)} runs" + (": " + ", ".join(map(str, differ[:6])) if differ else "."))
    print(f"\n#### {eng}: readings (light)\n")
    print("| State | Hz | Reduce | (a) frames between, past target px, lands ms | (b) largest step / own advance px, holds (10, 20, 30 Hz) | (e) met ms, peak / bound px, trail / interval px (20, 30, 60 Hz) | (c) lag frames, step off own px | (d) even: holds, largest / own px; uneven: holds | (f) turn: jump / first's largest px, ends ms; reversal: glide ms |")
    print("|---|---|---|---|---|---|---|---|---|")
    get = {(r["cell"], r["state"], r["hz"], r["reduced"]): r for r in rows if r["theme"] == "light"}
    for s in states:
        for hz in (60, 120):
            for red in (False, True):
                a = get.get(("set", s, hz, red), {}).get("reading", {}).get("mid", {})
                st = get.get(("stream", s, hz, red), {}).get("reading", {})
                b = "; ".join(f"{st[k]['b']['maxStep']}/{st[k]['b']['ownAdvance']}, {st[k]['b']['holds']}" for k in ("10Hz", "20Hz", "30Hz") if k in st and st[k].get("b"))
                e = "; ".join(f"{st[k]['e']['metMs']}, {st[k]['e']['startPeak']}/{st[k]['e']['setBound']}, {st[k]['e']['trailPx']}/{st[k]['e']['oneIntervalPx']}" for k in ("20Hz", "30Hz", "60Hz") if k in st and st[k].get("e"))
                c = get.get(("display", s, hz, red), {}).get("reading", {})
                d = get.get(("linked", s, hz, red), {}).get("reading", {})
                f = get.get(("presets", s, hz, red), {}).get("reading", {})
                ft, fb = f.get("turn", {}), f.get("back", {})
                bg = (fb.get("glides") or [{}, {}])
                print(f"| {s} | {hz} | {'yes' if red else 'no'} | {a.get('between')}, {a.get('pastTarget')}, {None if a.get('landedMs') is None else round(a.get('landedMs'), 1)} | {b} | {e} | {c.get('lagFrames')}, {c.get('stepOffOwn')} | "
                      f"{d.get('even', {}).get('holds')}, {d.get('even', {}).get('maxStep')}/{d.get('even', {}).get('ownAdvance')}; {d.get('uneven', {}).get('holds')} | "
                      f"{ft.get('largestStepAfterTurn')}/{ft.get('firstLargestStep')}, {ft.get('turnEnds')}; {bg[1].get('ms') if len(bg) > 1 else None} |")
