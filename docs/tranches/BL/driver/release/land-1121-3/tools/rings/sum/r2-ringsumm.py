# ringsumm.py <r1cells.json>: per atom, the range over the four grounds of each ring's lowest
# centreline sample (edge or arc, whichever is lower), base / head.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"), d["scheme"], "forced" if d.get("forced") == "1" else "")
out = {}
for t in ("base", "head"):
    r = d["trees"][t].get("rings", {})
    if "error" in r: print(t, "ERROR", r["error"][:200]); continue
    for g, row in r.items():
        for a, x in row.items():
            if not x.get("found"): continue
            v = [y for y in (x.get("edgeMin"), x.get("arcMin")) if y is not None]
            if v: out.setdefault(a, {}).setdefault(t, []).append(min(v))
lo_all = {"base": [], "head": []}
for a, tv in out.items():
    s = " / ".join(f"{min(tv[t]):.2f}-{max(tv[t]):.2f}" if t in tv else "-" for t in ("base", "head"))
    for t in tv: lo_all[t].append(min(tv[t]))
    print(f"  {a:14} {s}")
print("  lowest", {t: min(v) if v else None for t, v in lo_all.items()})
