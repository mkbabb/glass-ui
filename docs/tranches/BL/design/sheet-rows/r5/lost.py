# lost.py <readings.json...>: for each lost cell, the clicks the page saw (kind, pointerId,
# target), the box's spread (top) from the press to its click, the frames in that span, the
# plate's play state at the film's end, and where the box ended.
import json, sys
for path in sys.argv[1:]:
    for r in json.load(open(path)):
        if r.get("group") != "lost":
            continue
        if r.get("error"):
            print(r["label"], r.get("lead"), "error", r["error"][:120]); continue
        m = r.get("marks") or []
        down = next((x["t"] for x in m if x["what"].startswith("pointerdown:")), None)
        click = next((x["t"] for x in m if x["what"].startswith("click:")), None)
        f = r.get("frames") or []
        span = [x for x in f if down is not None and click is not None and down <= x["t"] <= click and x.get("top") is not None]
        spread = (max(x["top"] for x in span) - min(x["top"] for x in span)) if span else None
        clicks = (r.get("reads") or [{}])[0].get("clicks")
        last = f[-1] if f else {}
        print(f'{r["engine"]:8} {r["label"]:5} lead={r["lead"]} clicks={clicks} press->click {None if click is None or down is None else round(click-down,1)} ms, spread={None if spread is None else round(spread,2)} px over {len(span)} frames; end top={last.get("top")} scrim={last.get("scrim")} play={last.get("play")} counts={r.get("counts")}')
