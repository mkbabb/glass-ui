# sum.py <json...>: per cell, the motion from the last frame before the release (refuse) or the
# close (rev) on: the box's
# largest one-frame step, its lowest point (bottom sheets: the top's largest value; side: the
# left's), where it ends, the dim's largest one-frame step, the box's height spread, the frames
# with the plate at full transparency, and leave-finished after the host's close.
import json, sys

def num(x):
    return None if x is None else round(x, 2)

for path in sys.argv[1:]:
    for r in json.load(open(path)):
        if r.get("group") not in ("refuse", "rev", "freeze"):
            continue
        f = r.get("frames") or []
        marks = {m["what"]: m["t"] for m in r.get("marks", [])}
        t0 = marks.get("release", marks.get("close", marks.get("open", 0)))
        before = [x for x in f if x["t"] < t0]
        after = before[-1:] + [x for x in f if x["t"] >= t0]
        side = r.get("s") == "side"
        key = "left" if side else "top"
        steps, dims, low = [], [], None
        for a, b in zip(after, after[1:]):
            if a[key] is not None and b[key] is not None:
                steps.append((abs(b[key] - a[key]), b["t"]))
            if a["scrim"] is not None and b["scrim"] is not None:
                dims.append((abs(b["scrim"] - a["scrim"]), b["t"]))
        vals = [x[key] for x in after if x[key] is not None]
        low = max(vals) if vals else None
        hs = [x["h"] if not side else x["w"] for x in after if x["present"] and x["h"] is not None]
        big = max(steps) if steps else (0, None)
        bigd = max(dims) if dims else (0, None)
        lf = marks.get("leave-finished")
        hc = marks.get("host-close", marks.get("close"))
        tag = " ".join(f"{k}={r[k]}" for k in ("refuse", "s", "nm", "rm", "dark", "touch", "kind", "lead") if r.get(k))
        print(f"{r['engine']:8} {r['label']:5} {r['group']:6} {tag:34} step {num(big[0]):>7} @{num(big[1])} dim {num(bigd[0]):>6} "
              f"low {num(low)} end {num((after or [{}])[-1].get(key))} size {num(min(hs)) if hs else None}..{num(max(hs)) if hs else None} "
              f"lf {num(lf - hc) if lf is not None and hc is not None else None} open {r.get('open')} det {r.get('detent')} {r.get('error','')[:60]}")
