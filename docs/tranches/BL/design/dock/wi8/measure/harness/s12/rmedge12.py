# rmedge12.py <rows.json[.gz]>...: MEASURE-12 part S (RU-276, RU-278). Under Reduce Motion, per mark: each of the plate's
# four painted edges from its rest before the mark to its rest after it. Printed per edge whose change is over 1 px: the
# change, the time from the mark to the first row off the old rest and to the first row from which it stays within 0.5 px
# of the new rest, and the largest share of the change one row carries. RU-276's witness: the edge passes from old to new
# over 100 to 150 ms with no step: it lands no sooner than 84 ms (100 less a frame) and no later than 167 ms (150 and a
# frame), and no row carries more than half the change.
import gzip, json, sys
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
bad_all = 0
for f in sys.argv[1:]:
    d = load(f); rows = d["rows"]; marks = d["marks"]
    E = lambda r: (lambda p: {"L": p["x"], "R": p["x"] + p["w"], "T": p["y"], "B": p["y"] + p["h"]})(r["el"]["plate"])
    out = []
    for j, m in enumerate(marks):
        i0 = next(i for i, r in enumerate(rows) if r["t"] >= m["t"])
        t1 = marks[j + 1]["t"] if j + 1 < len(marks) else float("inf")
        seg = [r for r in rows[i0:] if r["t"] < t1]
        a, b = E(rows[i0 - 1]), E(seg[-1])
        for k in "LRTB":
            ch = b[k] - a[k]
            if abs(ch) <= 1: continue
            xs = [E(r)[k] for r in seg]
            off = next((i for i, x in enumerate(xs) if abs(x - a[k]) > 0.5), None)
            land = next(i for i in range(len(xs)) if all(abs(x - b[k]) <= 0.5 for x in xs[i:]))
            prev = [a[k]] + xs
            step = max(abs(prev[i + 1] - prev[i]) for i in range(len(xs))) / abs(ch)
            ms = seg[land]["t"] - m["t"]
            ok = 84 <= ms <= 167 and step <= 0.5
            bad_all += not ok
            out.append(f"{m['name']} {k} {ch:+.1f}px off {seg[off]['t'] - m['t']:.0f} land {ms:.0f} ms, step {step * 100:.0f}% {'pass' if ok else 'FAIL'}")
    print(f"{f.split('/')[-1].split('.')[0]} [{'/'.join(f.split('/')[-3:-1])}]: " + ("; ".join(out) or "no edge moves over 1 px"))
print(f"{bad_all} edge(s) outside the witness")
