# hold-sum.py <json...>: per freeze cell, the box's top spread from the first press on a
# control (Clear or Act) to the last release, and the frames in that span; then the largest
# one-frame step of the box and the dim over the whole film.
import json, sys
for path in sys.argv[1:]:
    for r in json.load(open(path)):
        if r.get("group") != "freeze":
            continue
        f = r.get("frames") or []
        marks = r.get("marks") or []
        downs = [m["t"] for m in marks if m["what"].startswith("pointerdown") and (":clear" in m["what"] or ":act" in m["what"])]
        ups = [m["t"] for m in marks if m["what"].startswith("pointerup") or m["what"].startswith("pointercancel")]
        span = "no press on a control"
        if downs and ups:
            a, b = downs[0], max(ups)
            tops = [x["top"] for x in f if a <= x["t"] <= b and x.get("top") is not None]
            span = f"{round(max(tops) - min(tops), 2) if tops else None} px over {len(tops)} frames ({round(b - a)} ms)"
        step = dim = 0
        for p, q in zip(f, f[1:]):
            if p.get("top") is not None and q.get("top") is not None: step = max(step, abs(q["top"] - p["top"]))
            if p.get("scrim") is not None and q.get("scrim") is not None: dim = max(dim, abs(q["scrim"] - p["scrim"]))
        print(f"{r['engine']:8} {r['label']:5} {r.get('kind',''):8} lead {r.get('lead')} tail {r.get('tail',1600)}: under the presses {span}; step {round(step,2)} dim {round(dim,3)}")
