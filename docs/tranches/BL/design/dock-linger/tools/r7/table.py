# table.py: round 7's browser readings as one markdown table, from readings/r7/<engine>-<tag>.json.
# An entry is "base / round 6's cure / cure" where all three ran, else "base / cure", else "cure".
# A time is from the event to the class change that starts the fold. "open (outside N)": still
# open 12 s after the leave (15 s for infodone, surfpick, ratepick), and a press outside then
# folded it in N ms. For Escape cells: "N ms" to the fold, "+reopen" if the dock opened again
# within 500 ms, then "; M ms" for the second hover's leave. f: in-between width frames in the
# fold's first 1.2 s; a: the most animations running in the dock in any of those frames.
# "[hand-off reopened]": the fold's hand-off of focus to Home opened the dock again (dock2 cells).
import json, sys
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/readings/r7"
cols = [("chromium", "lf", "light, full"), ("chromium", "dr", "dark, reduce"), ("webkit", "lf", "light, full"), ("webkit", "dr", "dark, reduce")]
data, vers = {}, {}
for e, t, _ in cols:
    try: d = json.load(open(f"{L}/{e}-{t}.json"))
    except FileNotFoundError: continue
    vers[e] = d["version"]
    for r in d["results"]: data[(e, t, r["tree"], r["cell"])] = r
def fmt(r):
    if r is None: return None
    if "error" in r: return "error"
    n = lambda x: f"{round(x):,} ms"
    if r["cell"] == "rest": return "open" if r.get("openAfter8s") else "folded"
    if r["cell"].endswith("Escape"):
        s = n(r["ms"]) if r.get("ms") is not None else "open"
        if r.get("reopened"): s += " +reopen"
        s += "; " + (n(r["secondMs"]) if r.get("secondMs") is not None else f"open (outside {round(r['outsideMs'])})" if r.get("outsideMs") is not None else "open")
        return s
    if r.get("ms") is None:
        if r["cell"] == "kbreturn" and r.get("escapeMs") is not None: return f"open at 9 s, Esc {round(r['escapeMs'])}"
        if r["cell"] in ("tabpers", "persseat") and r.get("afterTab", r.get("afterClick")) == "body": pass
        s = f"open (outside {round(r['outsideMs'])})" if r.get("outsideMs") is not None else "open"
        if r.get("openAfterFold"): s += " [hand-off reopened]"
        return s
    s = n(r["ms"])
    if r.get("openAfterFold") or r.get("openAfterClick"): s += " [hand-off reopened]"
    if r["cell"] == "tabpers" and r.get("afterTab") != "dock2:Home": s += " [Tab gave Home no focus]"
    m = r.get("morph")
    if m: s += f" ({m['between']} f" + (f", {m['anims']} a)" if r["motion"] == "reduce" else ")")
    return s
cells = []
for k in data:
    if k[3] not in cells: cells.append(k[3])
print("| cell | " + " | ".join(f"{e} {vers.get(e, '')}, {lab}" for e, t, lab in cols) + " |")
print("| --- " * (len(cols) + 1) + "|")
for c in cells:
    row = []
    for e, t, _ in cols:
        parts = [fmt(data.get((e, t, tr, c))) for tr in ("r6b0", "r6@slim-dist-r6", "r6")]
        parts = [p for p in parts if p is not None]
        row.append(" / ".join(parts) if parts else "not run")
    print(f"| {c} | " + " | ".join(row) + " |")
