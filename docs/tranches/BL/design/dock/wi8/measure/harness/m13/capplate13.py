# capplate13.py [--plant] <rows.json[.gz]>...: MEASURE-13 part H.1, RU-378 (the third clause). read12's "the host's cap
# returned: the plate is at layout" read the ROOT's box, which under RU-281 (i) is the room and does not move when the cap
# does, so it printed "never" on p5-many-lift-fine. Restated to read the plate, as s12/caprest12.py does: per cap change
# (the marks `lift` and `cap`),
#   (a) the plate stays at its rest box from no later than two rows after the change, and
#   (b) at that rest every seat whose box lies inside the run's port lies inside the plate (0.5 px), and the plate's
#       insets from the root are equal at both ends (0.5 px): the plate is the root less the shed (ORCH-LINES-11 item 1).
# `--plant` reads the same rows with the plate held at its capped box from the lift to the next mark (RU-378's plant,
# applied to the rows: the clause reads geometry alone, no ground, timing or touch, so the rows carry it), and must
# read RED. Out: logs/m13-capplate.txt.
import gzip, json, sys
plant = "--plant" in sys.argv
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
bad = 0
for f in [a for a in sys.argv[1:] if not a.startswith("--")]:
    d = load(f); rows = d["rows"]; marks = d["marks"]
    P = lambda r: r["el"]["plate"]; D = lambda r: r["el"]["dock"]
    if plant:
        lift = next((m for m in marks if m["name"] == "lift"), None)
        if lift:
            i0 = next(i for i, r in enumerate(rows) if r["t"] >= lift["t"])
            nxt = min([m["t"] for m in marks if m["t"] > lift["t"]], default=float("inf"))
            held = dict(P(rows[i0 - 1]))
            for r in rows[i0:]:
                if r["t"] < nxt: r["el"]["plate"] = dict(held)
    out = []
    for m in marks:
        if m["name"] not in ("lift", "cap"): continue
        i0 = next(i for i, r in enumerate(rows) if r["t"] >= m["t"])
        nxt = [mm["t"] for mm in marks if mm["t"] > m["t"]]
        seg = [r for r in rows[i0:] if not nxt or r["t"] < nxt[0]]
        end = P(seg[-1]); same = lambda r: all(abs(P(r)[k] - end[k]) <= 0.5 for k in ("x", "y", "w", "h"))
        first = next(i for i in range(len(seg)) if all(same(r) for r in seg[i:]))
        r = seg[-1]; dk = D(r); F = r["el"].get("full")
        li, ri = end["x"] - dk["x"], dk["x"] + dk["w"] - end["x"] - end["w"]
        outside = []
        for k, e in r["el"].items():
            if not k.startswith("seat#") or not e or not e.get("w") or e.get("vis") == 0: continue
            inport = not F or not F.get("w") or (e["x"] >= F["x"] - 0.5 and e["x"] + e["w"] <= F["x"] + F["w"] + 0.5)
            if inport and (e["x"] < end["x"] - 0.5 or e["x"] + e["w"] > end["x"] + end["w"] + 0.5): outside.append(k)
        ok = first <= 2 and abs(li - ri) <= 0.5 and not outside
        bad += not ok
        out.append(f"{m['name']}: at rest {first} rows after (bound 2); insets {li:.1f}/{ri:.1f}; seats in the port outside the plate {outside or 'none'} -> {'pass' if ok else 'FAIL'}")
    print(f"{f.split('/')[-1]}{' [plant: the plate held at its capped box after the lift]' if plant else ''}: " + "; ".join(out))
print(f"{bad} cap change(s) fail")
