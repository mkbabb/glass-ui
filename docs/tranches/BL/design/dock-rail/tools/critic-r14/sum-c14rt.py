# sum-c14rt.py (the round-14 critic) <json>...: probe-c14rt.mjs's reads. Per cell and change: the model's strength of the
# dot where the real region puts it, per painted frame from the change on (the frame before the change counts 0 where
# the dot moved), with each frame's time; the largest one-frame step after the first frame, its time and the frame's
# length; and the lowest value after the series first reaches 0.9 (a dip after the fade's end).
import json, sys

for path in sys.argv[1:]:
    d = json.load(open(path))
    print("==", path.split("/")[-1], d["engine"], d["version"])
    for key, c in d["cells"].items():
        if "error" in c: print(" ", key, "ERROR", c["error"][:200]); continue
        for act in ("expand", "collapse"):
            rows = [r for r in c[act]["rows"] if "now" in r]
            after = [r for r in rows if r["t"] >= 0]
            moved = [r for r in after if r["x"] != c[act]["x0"]]
            if not moved: print(f"  {key:20} {act:8} did not move"); continue
            i0 = after.index(moved[0])
            seq = [(after[i0 - 1]["t"] if i0 else 0.0, 0.0)] + [(r["t"], r["now"]) for r in after[i0:]]
            best = (0.0, None, None)
            for (t0, a), (t1, b) in zip(seq[1:], seq[2:]):
                if abs(b - a) > best[0]: best = (round(abs(b - a), 3), round(t1), round(t1 - t0))
            vals = [v for _, v in seq]
            hit = next((j for j, v in enumerate(vals) if v >= 0.9), None)
            dip = min(vals[hit:]) if hit is not None else None
            print(f"  {key:20} {act:8} first {seq[1][1]} | largest later step {best} | lowest after 0.9: {dip}")
            print("     ", " ".join(f"{round(t)}:{v}" for t, v in seq[:22]))
