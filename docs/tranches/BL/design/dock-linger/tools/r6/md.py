# md.py <json>...: round 6 (the round-5 critic's table), one row per cell, one column per engine and
# scheme/motion, each entry "base / round 5 / cure". Times are ms from the cell's event to the
# class change that starts the fold; (n f) the fold's in-between width frames in its first
# 1.2 s, and under Reduce Motion (n a) the most animations running in the dock in a frame.
import json
import sys

ORDER = ["r6b0", "r6x", "r6"]


def one(r):
    if r is None:
        return "–"
    if "error" in r:
        return "error"
    c = r["cell"]
    if c == "rest":
        return "open" if r.get("openAfter8s") else "folded"
    if c == "dogleg":
        if r.get("foldMsAfterPick") is not None:
            return f"{r['foldMsAfterPick']:,.0f} ms after the pick"
        return "open at 8 s" if r.get("dockOpenAt8s") else "folded"
    m = r.get("morph") or {}
    fr = ""
    if m:
        fr = f" ({m['between']} f, {m['anims']} a)" if r["motion"] == "reduce" else f" ({m['between']} f)"
    if r.get("ms") is not None:
        return f"{r['ms']:,.0f} ms{fr}"
    s = "open at " + str(int(r.get("note", "open 0").split()[1]) // 1000) + " s"
    for k, w in (("escapeMs", "Esc"), ("outsideMs", "outside")):
        if r.get(k) is not None:
            s += f", {w} {r[k]:,.0f} ms"
    return s


cols, rows = [], {}
for path in sys.argv[1:]:
    d = json.load(open(path))
    eng = d["engine"]
    for r in d["results"]:
        col = f"{eng} {d['version']}, {r['scheme']}, {r['motion']}"
        if col not in cols:
            cols.append(col)
        rows.setdefault(r["cell"], {}).setdefault(col, {})[r["tree"]] = r

print("| cell | " + " | ".join(cols) + " |")
print("| --- | " + " | ".join("---" for _ in cols) + " |")
for cell, by in rows.items():
    out = []
    for col in cols:
        t = by.get(col, {})
        out.append(" / ".join(one(t.get(n)) for n in ORDER if n in t) or "–")
    print(f"| {cell} | " + " | ".join(out) + " |")
