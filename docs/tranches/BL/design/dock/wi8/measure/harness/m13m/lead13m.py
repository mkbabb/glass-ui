# lead13m.py <rows.json[.gz]>...: MEASURE-13 part M, RU-344 as amended M3, read on the one build's rows alone (no diag log):
# hard cell 5's retarget leg timed from the aim (the `retarget` mark) and from the loop's last frame before the aim, the
# clock the source runs on. The rows are sampled once a frame in requestAnimationFrame, the frame the carrier's loop steps
# in while it glides, so the loop's last frame before the aim is the last row before the mark (m13/lead13.py read it from
# diag13's carrier log on the twelfth tip, `trig.last`; this reads the same frame from the rows). The landing is leg12's:
# the first row from which every seat stays within 0.5 px of its rest. Per take: the lead (the aim less that row), the row
# interval (the median gap after the aim), the landing from the aim and from the loop's frame, and the clause: the leg
# lands on its seat, at 167 ms less one row interval or later from the loop's frame (the floor solves the band at 167 ms
# on the loop's clock; a row lands on a frame).
import gzip, json, sys
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
ok = bad = 0
for f in sys.argv[1:]:
    try: d = load(f)
    except Exception as e: print(f"{f}: unreadable ({e})"); continue
    rows = d["rows"]; m = next((m for m in d.get("marks", []) if m["name"] == "retarget"), None)
    if not m: print(f"{f.split('/')[-2]}/{f.split('/')[-1][:40]}: no retarget mark"); continue
    seats = [k for k in rows[0]["el"] if k.startswith("seat#")]
    xs = lambda r: [r["el"][k]["x"] for k in seats if r["el"].get(k) and "x" in r["el"][k]]
    before = [r for r in rows if r["t"] < m["t"]]; after = [r for r in rows if r["t"] >= m["t"]]
    end = xs(after[-1])
    band = next(r for i, r in enumerate(after) if all(abs(a - b) <= 0.5 for r2 in after[i:] for a, b in zip(xs(r2), end)))
    gaps = sorted(b["t"] - a["t"] for a, b in zip(after, after[1:])); iv = gaps[len(gaps) // 2]
    lead = m["t"] - before[-1]["t"] if before else 0.0
    la = band["t"] - m["t"]; ll = la + lead
    v = ll >= 167 - iv
    ok += v; bad += (not v)
    print(f"{f.split('/')[-2]}/{f.split('/')[-1].split('.')[2]}: lead {lead:.1f} ms, row interval {iv:.1f} ms; landed {la:.1f} ms from the aim, {ll:.1f} ms from the loop's last frame; {'on its seat at 167 ms less one interval or later' if v else 'SHORT of 167 ms less one interval'}")
print(f"lead13m: {ok} takes on the clause, {bad} short")
