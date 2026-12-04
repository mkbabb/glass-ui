"""sum203.py <probe.json>: per refuse or freeze cell, the end state, the largest step of the box
(top or left) in one frame while the plate shows (opacity above 0.05) and over all frames, the
largest step of the scrim, and the plate's lowest opacity after the release."""
import json
import sys

for r in json.load(open(sys.argv[1])):
    fr = r.get("frames") or []
    rel = next((m["t"] for m in r.get("marks", []) if m["what"] == "release"), 0)
    last = fr[-1] if fr else {}
    shown = allstep = dim = 0.0
    lowop = 1.0
    for a, b in zip(fr, fr[1:]):
        if a["top"] is None or b["top"] is None:
            continue
        s = max(abs(b["top"] - a["top"]), abs((b["left"] or 0) - (a["left"] or 0)))
        allstep = max(allstep, s)
        if min(a.get("op") or 0, b.get("op") or 0) > 0.05:
            shown = max(shown, s)
        if a["scrim"] is not None and b["scrim"] is not None:
            dim = max(dim, abs(b["scrim"] - a["scrim"]))
        if b["t"] >= rel and b.get("op") is not None:
            lowop = min(lowop, b["op"])
    tag = " ".join(f"{k}={r[k]}" for k in ("group", "kind", "lead", "refuse", "s", "nm", "rm", "dark", "touch") if r.get(k) is not None)
    print(f"{r['engine']:8} {r['label']:9} {tag:44} end top {last.get('top')} left {last.get('left')} h {last.get('h')} op {last.get('op')} play '{last.get('play', '')}' | step shown {shown:.2f} all {allstep:.2f} dim {dim:.3f} lowest op {lowop:.3f} | open {r.get('open')} detent {r.get('detent')} counts {r.get('counts')} {r.get('error', '')[:80]}")
