# lead13.py <rows.json>...: MEASURE-13 part H.3 and H.1, RU-344 as amended M3: hard cell 5's retarget leg, per take, timed
# from the aim (the `retarget` mark, s12/leg12.py's form) and from the loop's last frame before the aim (the clock the
# source runs on: diag13's `trig` entry at the retarget, its `last`, and the next `frame` entry's dt). The landing is
# leg12's: the first row from which every seat stays within 0.5 px of its rest. Printed per take: the trigger's lead
# over the last frame (ms before the aim), the first frame's dt, the landing from the aim and from `last`, and whether
# the landing from `last` is 167 ms or more less one row interval (the floor solves the band at 167 ms on the loop's
# clock; a row lands on a frame, so the band is reached at the first frame at or after 167 ms).
import gzip, json, sys
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
for f in sys.argv[1:]:
    d = load(f); rows = d["rows"]; t0 = d["h12t0"]; m = next(m for m in d["marks"] if m["name"] == "retarget")
    seats = [k for k in rows[0]["el"] if k.startswith("seat#")]
    xs = lambda r: [r["el"][k]["x"] for k in seats if r["el"].get(k) and "x" in r["el"][k]]
    after = [r for r in rows if r["t"] >= m["t"]]
    end = xs(after[-1])
    band = next(r for i, r in enumerate(after) if all(abs(a - b) <= 0.5 for r2 in after[i:] for a, b in zip(xs(r2), end)))
    aim = m["t"] + t0
    trig = next(e for e in d["h12"] if e["k"] == "trig" and e["t"] >= aim - 1)
    fr = next(e for e in d["h12"] if e["k"] == "frame" and e["t"] >= trig["t"])
    gaps = [b["t"] - a["t"] for a, b in zip(after, after[1:])]
    land_aim = band["t"] - m["t"]
    lead = aim - trig["last"] if trig["pending"] and trig["last"] is not None else 0.0
    land_last = land_aim + lead
    iv = sorted(gaps)[len(gaps) // 2]
    print(f"{f.split('/')[-2]}: pending {trig['pending']}, lead {lead:.1f} ms, first dt {fr['dt'] * 1000:.1f} ms, row interval {iv:.1f} ms; "
          f"landed {land_aim:.1f} ms from the aim, {land_last:.1f} ms from the loop's last frame; "
          f"{'on its seat at 167 ms or more' if land_last >= 167 - iv else 'short of 167 ms less one interval'}")
