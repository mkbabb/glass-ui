# gate.py <record dir> <engine>: reads witness-{base,cure}-<engine>-<ground>.json and prints,
# for each host and property, in and out: the frames that moved, the span's 60 Hz frames
# (ms / 16.667, rounded up), and the largest share one 60 Hz frame carries; then the
# ruling's two lines (at least 6 frames, at most a third) and the card and hover cells.
import glob, json, math, os, sys
R, eng = sys.argv[1], sys.argv[2]
for path in sorted(glob.glob(os.path.join(R, f"witness-*-{eng}-*.json"))):
    tree = os.path.basename(path).split("-")[1]
    d = json.load(open(path))
    for g, cell in d["grounds"].items():
        print(f"== {tree} {eng} {g}")
        worst = None
        for host, props in cell["frames"].items():
            for prop, legs in props.items():
                row = []
                for leg in ("in", "out"):
                    s = legs.get(leg)
                    if not s or not s.get("change"):
                        row.append("no change"); continue
                    f60 = math.ceil(s["ms"] / 16.667) if s["ms"] else 0
                    row.append(f"{s['frames']:2d} fr, {f60:2d} @60, {s['largest60']:.3f}")
                    if s["frames"] > 1:
                        w = (f60, s["largest60"], host, prop, leg)
                        worst = w if worst is None else (min(worst[0], f60), max(worst[1], s["largest60"]), *worst[2:])
                    else:
                        row[-1] += " CUT"
                print(f"  {host:14s} {prop:18s} in: {row[0]:28s} out: {row[1]}")
        if worst: print(f"  ruling: fewest 60 Hz frames {worst[0]} (>= 6), largest share {worst[1]:.3f} (<= 0.333)")
        for k, v in cell.get("card", {}).items(): print(f"  card {k}: ratio {v['ratio']}, central px {v['centralChanged']}")
        for k, v in cell.get("hover", {}).items(): print(f"  hover {k}: {v['delta']:+.2f}")
