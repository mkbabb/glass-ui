# caprest12.py <rows.json>...: MEASURE-12 part S (RU-281 (i), RU-309). read12's "the host's cap returned" clause takes the
# root's box for the plate's layout; under form (i) the plate rests at the root less the shed at each end. Per mark (lift,
# cap): the first row from which the plate stays at its last row's box within 0.5 px, and that box's insets from the root.
import gzip, json, sys
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
for f in sys.argv[1:]:
    d = load(f); rows = d["rows"]
    for m in d["marks"]:
        i0 = next(i for i, r in enumerate(rows) if r["t"] >= m["t"])
        nxt = [mm["t"] for mm in d["marks"] if mm["t"] > m["t"]]
        seg = [r for r in rows[i0:] if not nxt or r["t"] < nxt[0]]
        P = lambda r: r["el"]["plate"]; D = lambda r: r["el"]["dock"]
        end = P(seg[-1]); same = lambda r: all(abs(P(r)[k] - end[k]) <= 0.5 for k in ("x", "y", "w", "h"))
        first = next(i for i in range(len(seg)) if all(same(r) for r in seg[i:]))
        dk = D(seg[-1])
        print(f"{m['name']}: the plate at its rest {first} rows after the change; root {dk['x']:.1f}+{dk['w']:.1f}, plate {end['x']:.1f}+{end['w']:.1f}, insets {end['x'] - dk['x']:.1f}/{dk['x'] + dk['w'] - end['x'] - end['w']:.1f}")
