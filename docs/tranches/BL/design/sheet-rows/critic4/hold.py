# hold.py <readings.json...>: for each freeze cell, the plate's movement (top and left spread)
# between the first pointerdown and the last pointerup marks, the frames in that span, where the
# press landed (the mark's target), and where the box ended.
import json, sys
for path in sys.argv[1:]:
    for r in json.load(open(path)):
        if r.get("group") != "freeze" or r.get("error"):
            continue
        m = r.get("marks") or []
        downs = [x for x in m if x["what"].startswith("pointerdown:")]
        ups = [x for x in m if x["what"].startswith("pointerup:") or x["what"].startswith("pointercancel:")]
        f = r.get("frames") or []
        last = f[-1] if f else {}
        if not downs or not ups:
            print(r["engine"], r["label"], r.get("s"), r["kind"], r["lead"], "no press marks", last.get("top"), last.get("left")); continue
        t0, t1 = downs[0]["t"], ups[-1]["t"]
        span = [x for x in f if t0 <= x["t"] <= t1 and x["top"] is not None]
        sp = lambda k: round(max(x[k] for x in span) - min(x[k] for x in span), 2) if span else None
        print(f"{r['engine']:8} {r['label']:4} side={r.get('s') or 'bot':4} {r['kind']:7} lead={r['lead']} press on {downs[0]['what'].split(':')[-1]:8} held {len(span)} frames: top spread {sp('top')} left spread {sp('left')} | end top {last.get('top')} left {last.get('left')} scrim {last.get('scrim')} counts {r.get('counts')}")
