# table.py <json>...: one row per cell, "base / cure" for each run given (k6b0 / k6 / k6h when
# present). A time is ms from the event to the fold's class change; "open (outside N)" means
# still open at the cell's cap, then a press outside folded it in N ms. In brackets, the fold's
# in-between width frames (f) and, under Reduce Motion, the most animations in the dock (a).
import json, sys
runs = []
for p in sys.argv[1:]:
    d = json.load(open(p))
    key = p.rsplit("/", 1)[-1].replace(".json", "")
    runs.append((key, d))
cells = []
for _, d in runs:
    for r in d["results"]:
        if r["cell"] not in cells:
            cells.append(r["cell"])
def fmt(r):
    if r is None: return "-"
    if "error" in r: return "error"
    v = r.get("ms")
    if r["cell"] == "rest": return "open" if r.get("openAfter8s") else "folded"
    s = f"{v:,.0f} ms" if v is not None else f"open (outside {r.get('outsideMs')})" if r.get("outsideMs") is not None else "open"
    if r["cell"] == "kbreturn" and v is None: s = f"open at 9 s (Esc {r.get('escapeMs')})"
    m = r.get("morph")
    if m: s += f" ({m['between']} f" + (f", {m['anims']} a)" if r.get("motion") == "reduce" else ")")
    if r.get("openAfterFold") is not None: s += f" [reopened {'yes' if r['openAfterFold'] else 'no'}]"
    if r["cell"] == "escsum": s += f" [on reopen {r.get('onReopen')}]"
    return s
print("| cell | " + " | ".join(k for k, _ in runs) + " |")
print("| --- " * (len(runs) + 1) + "|")
for c in cells:
    row = []
    for _, d in runs:
        by = {r["tree"]: r for r in d["results"] if r["cell"] == c}
        row.append(" / ".join(fmt(by.get(t)) for t in ("k6b0", "k6", "k6h") if t in by) or "-")
    print(f"| {c} | " + " | ".join(row) + " |")
