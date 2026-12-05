#!/usr/bin/env python3
"""sum-r2.py <readings.json>...: round 2's tallies. For each tree and cell kind: how many cells
were armed (the keepalive or a press origin on the dock 1.9 s after the fold), and when armed
the seat's opacity, hit, inert and place past the folded dock's right edge. For the guard's own
cases: whether the keepalive armed mid-press, the activations, and where the release's click
went.
"""
import json
import sys
from collections import defaultdict

KEEP = ("k-ordinary", "k-fold-touch", "k-fold-mouse", "k-cancel", "off", "off-long", "hold", "up", "up-mouse")

for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"## {path.split('/')[-1]} ({d['engine']}, set {d['set']}, {d['at']})")
    tally = defaultdict(lambda: [0, 0, 0, []])
    for r in d["results"]:
        key = (r["tree"], r["kind"], r["vp"])
        t = tally[key]
        t[0] += 1
        if r.get("error"):
            t[2] += 1
            t[3].append("ERROR " + r["error"][:90])
            continue
        m = r.get("later") or r.get("after") or {}
        t[1] += 1 if r.get("armed") else 0
        if r["kind"] in KEEP:
            mid = (r.get("midPress") or {}).get("keepalive")
            acts = [x for x in r.get("marks", []) if x.startswith("activate")]
            click = next((e for e in r.get("releaseEvents", []) if e["type"] == "click"), None)
            t[3].append(f"mid={mid} end-keepalive={m.get('keepalive')} inert-in-layer={m.get('inertInLayer')} "
                        f"acts={acts} click->{click['target'][:40] if click else None}"
                        + (f" endOpen={r['endOpen']}" if "endOpen" in r else ""))
        elif r.get("armed"):
            t[3].append(f"{r.get('section', '')} {r['motion']} op={m.get('seatOpacity')} hit={m.get('seatHit')} "
                        f"inert={m.get('seatInert')} past={m.get('pastDockRight')}")
        if r.get("openClick") and r["kind"] in ("pick", "select"):
            t[3].append(f"open-click inDock={r['openClick']['inDock']}")
        if r.get("folded") is False:
            t[3].append("NOT FOLDED")
    for (tree, kind, vp), (n, a, e, notes) in sorted(tally.items()):
        print(f"- {tree} {kind} {vp}: {a} of {n} armed" + (f", {e} errors" if e else ""))
        for x in sorted(set(notes)):
            print(f"    {x}")
    print()
