# offset13.py <rows.json[.gz]>...: MEASURE-13 part H.3, RU-338's offset path, on the banked reversal rows (diag13's build,
# rows/m13-rev.<engine>/, m13/rev13.sh). In the reversal's first moving row (judge12's: the row after the reversal mark
# whose plate's start edge moves), the staying posture face (the face above 0.1 at both ends of the segment) against
# what could have placed it: its own move, the move of its region (the layers region it sits in, whose translate the
# carrier writes from the region's spring each frame), and the plate's start-edge step (from the painted box the
# carrier keeps, `prevPainted`). The write that gives the face its place is the one its move equals; judge12's clause
# asks the face to move by the plate's step (0.05 px).
import gzip, json, sys
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
for f in sys.argv[1:]:
    d = load(f); rows = d["rows"]; marks = d["marks"]
    mk = next((m for m in marks if m["name"].startswith("reverse")), None)
    if not mk: continue
    i0 = next(i for i, r in enumerate(rows) if r["t"] >= mk["t"])
    P = lambda r: r["el"].get("plate") or {}
    # the first row at or after the mark in which the plate's start edge moves
    i1 = next((i for i in range(max(1, i0), len(rows)) if abs(P(rows[i]).get("x", 0) - P(rows[i - 1]).get("x", 0)) > 0.01), None)
    if i1 is None: print(f"{f.split('/')[-1].split('.')[0]}: no moving row"); continue
    a, b = rows[i1 - 1]["el"], rows[i1]["el"]
    last = rows[-1]["el"]
    out = []
    for k in ("summary", "full"):
        if not (a.get(k) and b.get(k)): continue
        stays = (a[k].get("eop") or 0) > 0.1 and ((last.get(k) or {}).get("eop") or 0) > 0.1
        if not stays: continue
        dface = b[k]["x"] - a[k]["x"]; dplate = P(rows[i1])["x"] - P(rows[i1 - 1])["x"]
        dreg = (b.get("layers") or {}).get("x", 0) - (a.get("layers") or {}).get("x", 0)
        out.append(f"{k} stays: moves {dface:+.3f} px; its region (layers) {dreg:+.3f}; the plate's start edge {dplate:+.3f}; face against the plate {dface - dplate:+.3f}, against its region {dface - dreg:+.3f}; translate {b[k].get('s:translate')}")
    print(f"{f.split('/')[-2].split('.')[-1]} {f.split('/')[-1].split('.')[0]} row {i1} (+{rows[i1]['t'] - mk['t']:.1f} ms): " + ("; ".join(out) or "no staying face"))
