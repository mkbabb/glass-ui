# sum.py <readings.json...>: one line per cell: the label, the cell, where the plate ended,
# the largest one-frame step of the box (top or left) and of the scrim's opacity, the
# scrim's computed opacity in the cell's last frame, and, for uoh cells, each read.
import json, sys
for path in sys.argv[1:]:
    for r in json.load(open(path)):
        f = r.get("frames") or []
        step = dim = 0.0
        for a, b in zip(f, f[1:]):
            if a.get("top") is not None and b.get("top") is not None:
                step = max(step, abs(b["top"] - a["top"]), abs((b.get("left") or 0) - (a.get("left") or 0)))
            if a.get("scrim") is not None and b.get("scrim") is not None:
                dim = max(dim, abs(b["scrim"] - a["scrim"]))
        hs = sorted({x["h"] for x in f if x.get("h")} ) if r.get("group") in ("flip", "rev") else []
        last = f[-1] if f else {}
        tag = " ".join(f"{k}={r[k]}" for k in ("s", "nm", "uoh", "dark", "rm", "touch", "refuse", "lead") if r.get(k))
        line = f"{r['engine']:8} {r['label']:4} {r['group']:8} {r.get('kind',''):8} {tag:28} end top={last.get('top')} left={last.get('left')} h={last.get('h')} present={last.get('present')} scrim={last.get('scrim')} step={step:.2f} dim={dim:.3f}"
        if r.get("counts"): line += f" counts={r['counts']}"
        if "open" in r: line += f" open={r['open']}"
        if hs: line += f" heights={hs[:4]}{'…' if len(hs) > 4 else ''}"
        if r.get("error"): line += f" ERROR={r['error'][:120]}"
        marks = " ".join(f"{m['t']}:{m['what']}" for m in (r.get("marks") or []) if m["what"] in ("leave-finished", "ask", "host-close", "escape", "up", "reopen", "reclose", "open2"))
        if marks: line += f" | {marks}"
        print(line)
        if r.get("group") == "wheel":
            print("      " + " ".join(f"{x['at']}:{x['dy']}" + (f"/{x['region']}" if 'region' in x else '') for x in r.get("reads") or []))
            continue
        for x in r.get("reads") or []:
            sc = x.get("scrim") or {}
            print(f"      {x['at']:6} scrim shown={sc.get('shown')} opacity={sc.get('opacity')} inline={sc.get('inline')} anims={sc.get('anims')} plate={x.get('plate')}")
