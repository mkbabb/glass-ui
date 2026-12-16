#!/usr/bin/env python3
"""table5.py <readings/r5-glide-<engine>.json>...: round 3's glide cells as markdown, one
block per engine: each cell's green count by state (60 and 120 Hz, light and dark, with and
without Reduce Motion), whether light and dark read the same, then the readings of (c) and
the cadence cells at 60 and 120 Hz in light."""
import json, sys
from collections import defaultdict

CELLS = ["set", "stream:b", "stream:e", "display", "linked", "presets", "resume", "accel", "dropped", "quant"]
NAME = {"set": "(a) set", "stream:b": "(b) stream", "stream:e": "(e) from rest", "display": "(c) display rate",
        "linked": "(d) linked drag", "presets": "(f) presets 50 ms apart", "resume": "resume (a stream after 1.5 D of quiet)",
        "accel": "accel (every other frame, then every frame)", "dropped": "dropped (one frame missed)", "quant": "quant (a stepped clock at 5/6 of the display's rate)"}
ORDER = ["stack", "cure4", "shape4"]

def ok(r, c):
    if c == "stream:b": return r.get("passB")
    if c == "stream:e": return r.get("passE")
    return r["pass"]

for path in sys.argv[1:]:
    rows = json.load(open(path))
    eng = rows[0]["engine"]
    states = [s for s in ORDER if any(r["state"] == s for r in rows)]
    print(f"\n#### {eng}: green of runs\n")
    print("| Cell | " + " | ".join(states) + " |")
    print("|---|" + "---|" * len(states))
    for c in CELLS:
        base = c.split(":")[0]
        cnt = defaultdict(lambda: [0, 0])
        for r in rows:
            if r["cell"] != base: continue
            cnt[r["state"]][1] += 1
            cnt[r["state"]][0] += 1 if ok(r, c) else 0
        if any(cnt[s][1] for s in states):
            print(f"| {NAME[c]} | " + " | ".join(f"{cnt[s][0]}/{cnt[s][1]}" for s in states) + " |")
    by = defaultdict(dict)
    for r in rows:
        by[(r["cell"], r["state"], r["hz"], r["reduced"])][r["theme"]] = json.dumps(r.get("reading"), sort_keys=True)
    differ = [k for k, v in by.items() if len(set(v.values())) > 1]
    print(f"\nLight and dark read the same frames in {len(by) - len(differ)} of {len(by)} forms" + (": they differ in " + ", ".join(map(str, differ[:8])) if differ else "."))
    errs = [r for r in rows if r.get("error") or r.get("errors")]
    print(f"Rows with a page error: {len(errs)}.")
    get = {(r["cell"], r["state"], r["hz"], r["reduced"]): r for r in rows if r["theme"] == "light"}
    print(f"\n#### {eng}: readings (light)\n")
    print("| State | Hz | Reduce | (c) lag frames, largest step off own px | resume v0.05; v0.12: largest step / own px (ratio), met ms | accel v0.05; v0.12: ratio, holds | dropped v0.05; v0.12: ratio, holds | quant: largest step / one step px (ratio), holds |")
    print("|---|---|---|---|---|---|---|---|")
    for s in states:
        for hz in (60, 120):
            for red in (False, True):
                c = get.get(("display", s, hz, red), {}).get("reading", {})
                rs = get.get(("resume", s, hz, red), {}).get("reading", {})
                ac = get.get(("accel", s, hz, red), {}).get("reading", {})
                dr = get.get(("dropped", s, hz, red), {}).get("reading", {})
                q = get.get(("quant", s, hz, red), {}).get("reading", {})
                f = lambda d: "; ".join(f"{d[k]['ratio']}, {d[k]['holds']}" for k in ("v0.05", "v0.12") if k in d)
                rr = "; ".join(f"{rs[k]['maxStep']}/{rs[k]['ownAdvance']} ({rs[k]['ratio']}), {rs[k]['metMs']}" for k in ("v0.05", "v0.12") if k in rs)
                print(f"| {s} | {hz} | {'yes' if red else 'no'} | {c.get('lagFrames')}, {c.get('stepOffOwn')} | {rr} | {f(ac)} | {f(dr)} | {q.get('maxStep')}/{q.get('oneStepPx')} ({q.get('ratio')}), {q.get('holds')} |")
