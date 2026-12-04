# sel.py <readings.json...>: for each select cell, the box's movement (top) from the press on
# the select to its release, the frames in that span, the plate's play state in the span, and
# where the box ended.
import json, sys
for path in sys.argv[1:]:
    for r in json.load(open(path)):
        if r.get("group") != "select":
            continue
        if r.get("error"):
            print(r["label"], "error", r["error"][:120]); continue
        m = r.get("marks") or []
        down = next((x["t"] for x in m if x["what"].startswith("pointerdown:")), None)
        up = next((x["t"] for x in m if x["what"].startswith("pointerup:")), None)
        f = r.get("frames") or []
        span = [x for x in f if down is not None and up is not None and down <= x["t"] <= up and x.get("top") is not None]
        moved = (max(x["top"] for x in span) - min(x["top"] for x in span)) if span else None
        plays = sorted({str(x.get("play")) for x in span})
        last = f[-1] if f else {}
        on = next((x["what"] for x in m if x["what"].startswith("pointerdown:")), None)
        print(f'{r["engine"]:8} {r["label"]:5} lead={r["lead"]} {on} press->release {None if up is None or down is None else round(up-down,1)} ms: box moved {None if moved is None else round(moved,2)} px over {len(span)} frames, play {plays}; end top={last.get("top")} scrim={last.get("scrim")}')
