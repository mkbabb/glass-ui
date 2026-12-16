# leg12.py <rows.json>...: MEASURE-12 part S (RU-286). On p3-seat-long-coarse's rows, the retarget's leg read without the
# diag build: from the `retarget` mark (set just before the click that aims) to the first row from which the seats' x
# stays within 0.5 px of where they rest (the judge's landing band), and to the first row past the rest (the crossing).
import gzip, json, sys
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
for f in sys.argv[1:]:
    d = load(f); rows = d["rows"]; m = next(m for m in d["marks"] if m["name"] == "retarget")
    seats = [k for k in rows[0]["el"] if k.startswith("seat#")]
    xs = lambda r: [r["el"][k]["x"] for k in seats if r["el"].get(k) and "x" in r["el"][k]]
    after = [r for r in rows if r["t"] >= m["t"]]
    end = xs(after[-1]); d0 = xs(after[0])[0] - end[0]
    band = next(r for i, r in enumerate(after) if all(abs(a - b) <= 0.5 for r2 in after[i:] for a, b in zip(xs(r2), end)))
    cross = next((r for r in after if (xs(r)[0] - end[0]) * d0 < 0), None)
    print(f"{f.split('/')[-2]}: from the mark d {d0:.1f} px; within 0.5 px at {band['t'] - m['t']:.1f} ms; first past the rest {'none' if cross is None else f'{cross['t'] - m['t']:.1f} ms'}")
