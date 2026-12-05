#!/usr/bin/env python3
"""summarize.py <readings.json>...: one table per file of what each cell read.

pick, select, dragout, keys: armed (the keepalive or a press origin left on the seat after
the fold, 1.9 s after it lands), and when armed the seat's opacity, hit and place against the
dock's box; the opening tap's click target. k-*: whether the keepalive armed during the
press, its last state, and the activations. rmfold: the frames in which Home or the Sections
glyph shows inside the folded box.
"""
import json
import sys


def row(r):
    if r.get("error"):
        return f"ERROR {r['error'][:120]}"
    k = r["kind"]
    if k in ("pick", "select", "dragout", "keys", "swipe"):
        m = r.get("later") or r.get("after") or {}
        bits = ["ARMED" if r.get("armed") else "clear"]
        if r.get("armed"):
            bits.append(f"origin={m.get('origin')} opacity={m.get('seatOpacity')} hit={m.get('seatHit')} "
                        f"inert-in-layer={m.get('inertInLayer')} past-dock-right={m.get('pastDockRight')} "
                        f"clear-of-dock={m.get('clearOfDock')}")
        if r.get("openClick"):
            bits.append(f"open-click->{r['openClick']['target'].split('.')[0]} inDock={r['openClick']['inDock']}")
        if r.get("openPress"):
            bits.append(f"press={r['openPress'].get('pointer')}")
        if k in ("dragout", "swipe"):
            c = next((e for e in r.get("releaseEvents", []) if e["type"] == "click"), None)
            bits.append(f"release-click->{c['target'] if c else None} inDock={c['inDock'] if c else None}")
        if k == "keys":
            bits.append(f"pointer-events={r.get('pointerEvents')} item={r.get('focusedItem')} scripted-focus={bool(r.get('focusedByScript'))}")
        if not r.get("folded", True):
            bits.append("NOT FOLDED")
        return " ".join(bits)
    if k.startswith("k-"):
        log = r.get("keepaliveLog", [])
        armed = any(e["on"] for e in log)
        a = r.get("after", {})
        acts = [m for m in r.get("marks", []) if m.startswith("activate")]
        click = next((e for e in r.get("events", []) if e["type"] == "click"), None)
        return (f"armed-during-press={armed} end: keepalive={a.get('keepalive')} origin={a.get('origin')} "
                f"layer-inert={a.get('fullInert')} activations={acts} click->{click['target'] if click else None}")
    if k == "rmfold":
        return f"frames-shown-in-seal={r.get('shownInSeal')} of {len(r.get('frames', []))}, last at {r.get('shownMs')} ms"
    return json.dumps(r)[:200]


for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"## {path.split('/')[-1]} ({d['engine']}, set {d['set']}, {d['at']})")
    for r in d["results"]:
        name = " ".join(str(x) for x in (r["tree"], r["kind"], r.get("section", ""), r["vp"], r["motion"]) if x != "")
        print(f"- {name}: coarse={r.get('coarse')} {row(r)}")
    tally = {}
    for r in d["results"]:
        if r["kind"] in ("pick", "select", "dragout", "keys", "swipe"):
            t = tally.setdefault((r["tree"], r["kind"]), [0, 0, 0])
            t[0] += 1
            t[1] += 1 if r.get("armed") else 0
            t[2] += 1 if r.get("error") else 0
    for (tree, kind), (n, a, e) in sorted(tally.items()):
        print(f"  tally {tree} {kind}: {a} of {n} armed" + (f", {e} errors" if e else ""))
    print()
