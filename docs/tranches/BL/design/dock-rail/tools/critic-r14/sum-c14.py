# sum-c14.py (the round-14 critic) <json>...: probe-c14.mjs's reads. Per cell and change (an open, a fold): how far
# the dot moved, the dot by pixels where it now stands (`now`) and where it stood (`was`) on the change's first held
# frame, the largest one-frame step of each over the rest and the steps (its share of the whole change, 1), and the
# model's strength where it now stands on the first frame. Then the `now` series.
import json, sys

def big(seq):
    best = (0.0, None)
    for i, (a, b) in enumerate(zip(seq, seq[1:])):
        if abs(b - a) > best[0]: best = (round(abs(b - a), 3), i)
    return best

for path in sys.argv[1:]:
    d = json.load(open(path))
    print("==", path.split("/")[-1], d["engine"], d["version"], d.get("scheme"))
    for key, c in d["cells"].items():
        if "error" in c: print(" ", key, "ERROR", c["error"][:200]); continue
        for act in ("expand", "collapse"):
            a = c[act]; rows = a["rows"]
            now = [0.0] + [r["now"] for r in rows[1:]]; was = [r["was"] for r in rows]
            f0 = rows[1]
            print(f"  {key:22} {act:8} moved {a['moved']:5}px | first frame: now {f0['now']:.3f} was {f0['was']:.3f} model {f0['model']} | largest step: now {big(now)} was {big(was)}")
            print("      now", " ".join(f"{v:.2f}" for v in now), "| model", " ".join(str(r["model"]) for r in rows))
