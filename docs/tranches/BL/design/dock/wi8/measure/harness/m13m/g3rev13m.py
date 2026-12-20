# g3rev13m.py <rows.json[.gz]>...: MEASURE-13 part M, G-3 by RU-338's restated reading (part H's H.3: "the clause reads the
# reversal's own first row, with each face's role in that row"), on the one build's rows alone: in the reversal's own first
# row (the first row at or after the `reverse` mark), each posture face above 0.1 in the row before it and at the end (the
# face the reversal brings back) against the plate's start edge: its move less the plate's, bound 0.05 px (0.5 painted
# printed); its opacity through its ancestors (`eop`) printed. The twelfth's rows of the same cells are read beside.
import gzip, json, sys, os
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
for f in sys.argv[1:]:
    d = load(f); rows = d["rows"]; mk = next((m for m in d["marks"] if m["name"].startswith("reverse")), None)
    if not mk: continue
    name = os.path.basename(f).split(".")[0]; eng = os.path.basename(f).split(".")[2]; who = f.split("/")[-2]
    i0 = next(i for i, r in enumerate(rows) if r["t"] >= mk["t"])
    a, b, last = rows[i0 - 1]["el"], rows[i0]["el"], rows[-1]["el"]
    dp = (b.get("plate") or {}).get("x", 0) - (a.get("plate") or {}).get("x", 0)
    out = []
    for k in ("summary", "full"):
        if not (a.get(k) and b.get(k)): continue
        if not ((a[k].get("eop") or 0) > 0.1 and ((last.get(k) or {}).get("eop") or 0) > 0.1): continue
        off = (b[k]["x"] - a[k]["x"]) - dp
        out.append(f"{k} at {a[k].get('eop')} -> {b[k].get('eop')}: moves {b[k]['x'] - a[k]['x']:+.2f} px, the plate's start edge {dp:+.2f}, off it {off:+.2f} -> {'pass' if abs(off) <= 0.05 else 'FAIL'}")
    print(f"{who} {eng} {name} (+{rows[i0]['t'] - mk['t']:.1f} ms): " + ("; ".join(out) or "no face above 0.1 comes back in that row"))
