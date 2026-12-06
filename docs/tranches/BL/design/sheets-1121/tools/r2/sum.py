# sum.py <reading.json>...: one line a cell, the fields each group's witness reads.
import json, sys

def r(x, n=2):
    return None if x is None else round(x, n)

for path in sys.argv[1:]:
    print(f"## {path.split('/')[-1]}")
    for row in json.load(open(path)):
        g, lab, name = row.get("group"), row["label"], row.get("name") or row.get("s")
        head = f"{row['engine'][:2]} {lab:9s} {g}:{name}"
        if row.get("error"):
            print(head, "ERROR", row["error"][:200]); continue
        if g == "off":
            print(head, f"scrim before {row['scrimBefore']} | frames after close {row['scrimFrames']} last {row['scrimLast']} ms ops {row['scrimOps'][:6]} | plate frames {row['plateFrames']}")
        elif g == "lean":
            print(head, f"rest {row['rest']['top']} held {row['held']['top']} drag {row['held']['drag']} after {row['after']['top']}")
        elif g == "leantouch":
            print(head, f"rest {row['rest']['top']} box {row['boxRange']} after {row['after']['top']} list {row['after']['list']}")
        elif g == "strip":
            print(head, f"overflow {row['overflow']} strip {row['rest']['strip']} -> {row['after']['strip']} top {row['rest']['top']} -> {row['after']['top']}")
        elif g == "offopen":
            print(head, f"first scrim {row['firstScrim']} | frames short of whole {row['partFrames']} last {row['partLast']} ms ops {[round(x, 3) for x in row['partOps']]}")
        elif g == "drawermouse":
            print(head, f"rest {row['rest']} held drag {row['held']['drag']} top {row['held']['top']} | after {row['after']}")
        elif g == "handmouse":
            print(head, f"after first {row['afterFirst']} drag on second {row['dragOnSecond']} attr {row['dragAttr']} after {row['afterSecond']}")
        elif g in ("handover", "atlasd"):
            print(head, " | ".join(f"{s['what']}: top {s.get('top')} list {s.get('list')}" + (f" box {s.get('boxRange')} lists {s.get('listRange')}" if 'boxRange' in s else "") for s in row["steps"]))
        elif g == "flick":
            fr = row["frames"]
            marks = {m["what"]: m["t"] for m in row["marks"]}
            lift = marks.get("lift"); touch = marks.get("touch")
            at = [f for f in fr if f["t"] <= lift][-1] if lift else None
            end = fr[-1]
            print(head, f"rest {row['rest']['top'] if row['rest'] else None} at lift top {at and at['top']} list {at and at['list']} | end top {end['top']} list {end['list']}")
        elif g == "armed":
            print(head, f"moved on hover {row['movedOnHover']} drag on hover {row['dragOnHover']} end {row['end']} cancelled {row.get('cancelled')}")
        elif g == "wheel":
            print(head, f"listeners {row['listeners']} cdp {row.get('cdp')} moved {row['moved']}")
        elif g == "gpu":
            st = row.get("stats")
            print(head, f"renderer {str(row.get('renderer'))[:60]} stats {st} restAt {row.get('restAt')} list {row.get('list')} top {row.get('top')}")
        else:
            print(head, {k: v for k, v in row.items() if k not in ("frames", "steps", "ft")})
