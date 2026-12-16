# press_cmp.py <mine.json> <theirs.json> [label]: pair this critic's press witness with a recorded
# one, reading by reading (cell, key: drawn ratio, ink, active); print the count equal to the
# hundredth, any that differ, and per scheme and state the lowest and how many under 4.5:1.
import json, sys
a = {r["cell"]: r for r in json.load(open(sys.argv[1]))["results"]}
b = {r["cell"]: r for r in json.load(open(sys.argv[2]))["results"]}
label = sys.argv[3] if len(sys.argv) > 3 else ""
eq = n = 0; diffs = []; agg = {}
for cell, ra in a.items():
    rb = b.get(cell, {})
    for k, v in ra.items():
        if not isinstance(v, dict) or "drawn" not in v: continue
        n += 1
        w = rb.get(k)
        if w and round(w["drawn"], 2) == round(v["drawn"], 2): eq += 1
        else: diffs.append((cell, k, v["drawn"], w and w["drawn"]))
        scheme = "dark" if " dark " in f" {cell} " else "light"
        state = k.rsplit("-", 1)[1]
        g = agg.setdefault((scheme, state), [99, 0, 0, 0])
        g[0] = min(g[0], v["drawn"]); g[1] += v["drawn"] < 4.5; g[2] += 1; g[3] += (state == "press" and not v.get("active"))
print(f"{label}: {eq} of {n} readings equal to the hundredth")
for d in diffs[:10]: print("  differs", d)
for (s, st), (lo, under, cnt, noact) in sorted(agg.items()):
    print(f"  {s:5} {st:6} reads {cnt:3}  lowest {lo:.2f}  under 4.5: {under}" + (f"  press not :active: {noact}" if st == "press" else ""))
