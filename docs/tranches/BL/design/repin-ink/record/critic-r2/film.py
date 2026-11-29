# film.py <engine>: reads motion/{base,cure}-<engine>.jsonl. For each cell, setting and
# leg (the span between one mark and the next), each target's channels: how far it went,
# over how long, in how many changing frames, and the largest share of the change taken
# in one frame (1.0 is a cut). Travel: any frame whose translate, angle or box differs
# from the leg's first frame by more than half a pixel or a degree.
import json, sys

eng = sys.argv[1]


def legs(d):
    marks = d["marks"] + [["end", 1e9]]
    for (name, t0), (_, t1) in zip(marks, marks[1:]):
        yield name, [f for f in d["frames"] if t0 <= f["t"] < t1]


def chan(frames, k, key):
    v = [(f["t"], f[k][key]) for f in frames if f.get(k) and f[k].get(key) is not None]
    return v


def describe(series, unit=""):
    if len(series) < 2:
        return "absent" if not series else f"held {series[0][1]}{unit}"
    a, b = series[0][1], series[-1][1]
    steps = [(series[i][0], series[i][1] - series[i - 1][1]) for i in range(1, len(series))]
    moving = [(t, s) for t, s in steps if abs(s) > 1e-3]
    if not moving:
        return f"held {a}{unit}"
    total = sum(abs(s) for _, s in moving)
    big = max(abs(s) for _, s in moving) / total
    span = moving[-1][0] - moving[0][0]
    tag = " CUT" if big > 0.9 else ""
    return f"{a}->{b}{unit} over {span:.0f} ms, {len(moving)} frames, largest {big:.2f}{tag}"


for label in ("base", "cure"):
    try:
        lines = [json.loads(l) for l in open(f"motion/{label}-{eng}.jsonl")]
    except FileNotFoundError:
        continue
    for d in lines:
        if "error" in d:
            print(label, d["cell"], d["motion"], d["scheme"], "ERROR", d["error"])
            continue
        print(f"== {label} {eng} {d['cell']} {d['motion']} {d['scheme']}")
        for name, fr in legs(d):
            if not fr:
                continue
            keys = [k for k in fr[-1] if k != "t"]
            for k in keys:
                parts = [f"op {describe(chan(fr, k, 'o'))}"]
                ang = chan(fr, k, "a")
                if ang and any(abs(v - ang[0][1]) > 1 for _, v in ang):
                    parts.append(f"angle {describe(ang, 'deg')}")
                tx = [(t, (x ** 2 + y ** 2) ** 0.5) for (t, x), (_, y) in zip(chan(fr, k, "tx"), chan(fr, k, "ty"))]
                if tx and max(v for _, v in tx) > 0.5 and not (eng == "chromium" and d["cell"] == "anim"):
                    parts.append(f"translate up to {max(v for _, v in tx):.1f}px")
                xs, ys, hs = chan(fr, k, "x"), chan(fr, k, "y"), chan(fr, k, "h")
                if hs and any(abs(v - hs[0][1]) > 0.5 for _, v in hs):
                    parts.append(f"height {describe(hs, 'px')}")
                if ys and any(abs(v - ys[0][1]) > 0.5 for _, v in ys):
                    parts.append(f"y {describe(ys, 'px')}")
                if xs and any(abs(v - xs[0][1]) > 0.5 for _, v in xs):
                    parts.append(f"x {describe(xs, 'px')}")
                faces = [(f["t"], f[k]["faces"]) for f in fr if f.get(k) and "faces" in f[k]]
                if faces:
                    for i, nm in enumerate(("rest", "turned")):
                        parts.append(f"{nm} {describe([(t, v[i]) for t, v in faces])}")
                    parts.append(f"turned>0 while angle>1deg: {sum(1 for f in fr if f.get(k) and 'faces' in f[k] and f[k]['faces'][1] > 0.01 and abs(f[k]['a']) > 1)}")
                print(f"  {name:11} {k:12} " + "; ".join(parts))
