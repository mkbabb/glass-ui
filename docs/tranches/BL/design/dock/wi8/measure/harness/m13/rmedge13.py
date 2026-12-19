# rmedge13.py <rows.json[.gz]>...: MEASURE-13 part H.1, RU-378 (the fourth clause). s12/rmedge12.py with its 'enter'
# timing restated, and only that: on an 'enter' mark each edge is timed from the posture flip (the first row at or after the mark in which the dock
# carries `data-morphing`, which GlassDock sets in the flip's own pre-flush watch), not from the mark. On an 'enter' the
# mark is the pointer's entry and the flip follows the hover intent's wait (171 to 239 ms on the twelfth's rows), which
# rmedge12 counted against the edge; RU-329 times the open's start from the flip the same way. The witness is
# unchanged: from the flip, the edge passes from old to new landing no sooner than 84 ms (100 less a frame) and no later
# than 167 ms (150 and a frame), and no row carries more than half the change. Each edge prints both times (from the
# mark, rmedge12's, and from the flip). Plant: s12-oneframe (the plate seated in one frame), RED.
import gzip, json, sys
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
bad_all = bad_mark = 0
for f in sys.argv[1:]:
    d = load(f); rows = d["rows"]; marks = d["marks"]
    E = lambda r: (lambda p: {"L": p["x"], "R": p["x"] + p["w"], "T": p["y"], "B": p["y"] + p["h"]})(r["el"]["plate"])
    morph = lambda r: (r["el"].get("dock") or {}).get("a:data-morphing") is not None
    out = []
    for j, m in enumerate(marks):
        i0 = next(i for i, r in enumerate(rows) if r["t"] >= m["t"])
        t1 = marks[j + 1]["t"] if j + 1 < len(marks) else float("inf")
        seg = [r for r in rows[i0:] if r["t"] < t1]
        fi = next((i for i, r in enumerate(seg) if morph(r) and (i == 0 and not morph(rows[i0 - 1]) or i > 0 and not morph(seg[i - 1]))), None)
        if fi is None: fi = next((i for i, r in enumerate(seg) if morph(r)), None)
        tflip = seg[fi]["t"] if fi is not None else None
        a, b = E(rows[i0 - 1]), E(seg[-1])
        for k in "LRTB":
            ch = b[k] - a[k]
            if abs(ch) <= 1: continue
            xs = [E(r)[k] for r in seg]
            land = next(i for i in range(len(xs)) if all(abs(x - b[k]) <= 0.5 for x in xs[i:]))
            prev = [a[k]] + xs
            step = max(abs(prev[i + 1] - prev[i]) for i in range(len(xs))) / abs(ch)
            ms_mark = seg[land]["t"] - m["t"]
            ms = (seg[land]["t"] - tflip if tflip is not None else None) if m["name"] == "enter" else ms_mark
            ok = ms is not None and 84 <= ms <= 167 and step <= 0.5
            bad_all += not ok; bad_mark += not (84 <= ms_mark <= 167 and step <= 0.5)
            out.append(f"{m['name']} {k} {ch:+.1f}px {'flip +%.0f ms, land %s ms from the flip (%.0f from the mark)' % ((tflip - m['t']) if tflip is not None else float('nan'), ms if ms is None else round(ms), ms_mark) if m['name'] == 'enter' else 'land %.0f ms from the mark' % ms_mark}, step {step * 100:.0f}% {'pass' if ok else 'FAIL'}")
    print(f"{f.split('/')[-1].split('.')[0]} [{'/'.join(f.split('/')[-3:-1])}]: " + ("; ".join(out) or "no edge moves over 1 px"))
print(f"{bad_all} edge(s) outside the witness, 'enter' timed from the flip ({bad_mark} with every mark timed from the mark, rmedge12's form)")
