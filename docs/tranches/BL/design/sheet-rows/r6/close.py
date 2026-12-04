# close.py <json>...: the close cells (r6/probe.mjs, group close): the box's size on every
# frame it is present after the close, its edge's travel and the last present frame (ms from
# the close's mark). The cells run in the probe's order: the bottom sheet, the side sheet, the
# bottom sheet under Reduce Motion.
import json, sys
for path in sys.argv[1:]:
    for r in json.load(open(path)):
        if r.get("group") != "close":
            continue
        marks = {m.get("what"): m.get("t") for m in r.get("marks") or [] if isinstance(m, dict)}
        t0 = marks.get("close", 0) or 0
        fr = [f for f in r["frames"] if f.get("present") and f["t"] >= t0]
        side = any(f.get("left", 0) for f in fr)
        size = [f["w"] if side else f["h"] for f in fr]
        edge = [f["left"] if side else f["top"] for f in fr]
        print(f'{r["label"]} {r["engine"]} close {r.get("kind")} {"side" if side else "bot"} '
              f'{len(fr)} frames present; size {min(size):.2f} to {max(size):.2f}; edge {min(edge):.2f} to {max(edge):.2f}; '
              f'last present {fr[-1]["t"] - t0:.0f} ms; leave-finished {(marks.get("leave-finished") or 0) - t0:.0f} ms')
