# flick.py <readings.json>: the flick cells: when the box first moves after the touch, where it
# stands at the lift, its extreme and its rest, and the frames from the touch on.
import json, sys
for r in json.load(open(sys.argv[1])):
    if r["group"] != "flick" or r.get("error"): continue
    fr = r["frames"]; m = {x["what"]: x["t"] for x in r["marks"]}
    rest = r["rest"]["top"]; t0 = m["touch"]; t1 = m["lift"]
    first = next((f["t"] - t0 for f in fr if f["t"] >= t0 and (f["top"] is None or abs(f["top"] - rest) > 0.5)), None)
    during = [f for f in fr if t0 <= f["t"] <= t1 and f["top"] is not None]
    after = [f for f in fr if f["t"] > t1]
    tops = [f["top"] for f in fr if f["top"] is not None]
    ext = (min(tops) if r["dy"] < 0 else max(tops)) if tops else None
    print(f'{r["label"]} {r["name"]}: rest {rest}, touch to lift {round(t1 - t0)} ms, first move {first and round(first)} ms after the touch, at the lift {during[-1]["top"] if during else None}, extreme {ext}, last frame {fr[-1]["top"]} (list {fr[-1]["list"]})')
    print("   from the touch (ms, top, list):", [(round(f["t"] - t0), f["top"], f["list"]) for f in fr if f["t"] >= t0 - 20][:44:2])
