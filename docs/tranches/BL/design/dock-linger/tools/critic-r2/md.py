# md.py <json>...: markdown tables, one per engine, a row per cell, a column per scheme and
# motion, each entry "base / cure" (and "/ probe" where the probe tree c2x was read).
import json, sys
from collections import defaultdict
def val(r):
    if "error" in r: return "error"
    c = r["cell"]
    if c == "rest": return "open at 8 s" if r.get("openAfter8s") else "folded"
    if c == "kbreturn" and r.get("ms") is None: return f"open at 9 s, Esc {round(r['escapeMs'])} ms" if r.get("escapeMs") is not None else "open at 9 s"
    if r.get("ms") is None: return r.get("note", "open").replace(" ms after ", " ms after ").replace("open 15000 ms after done", "open at 15 s").replace("open 15000 ms after pick", "open at 15 s")
    s = f"{round(r['ms']):,} ms"
    if r.get("morph"): s += f" ({r['morph']['between']} f)"
    if c == "railsim" and r.get("railRelease") is not None: s += f" (rail lets go at {round(r['railRelease']):,})"
    return s
tabs = defaultdict(lambda: defaultdict(dict))
vers = {}
for p in sys.argv[1:]:
    d = json.load(open(p)); e = d["engine"]; vers[e] = d["version"]
    for r in d["rows"]:
        tabs[e][r["cell"]][(f"{r['scheme']}, {r['motion']}", r["tree"])] = val(r)
order = ["sweep","d4800","rest","focus","escape","outside","kbreturn","clickleave","eschover","kbtabout","panellong","menupick","railsim"]
for e, cells in tabs.items():
    cols = sorted({k[0] for c in cells.values() for k in c})
    print(f"\n#### {e} {vers[e]}\n")
    print("| cell | " + " | ".join(f"{c}: base / cure (/ probe)" for c in cols) + " |")
    print("| --- |" + " --- |" * len(cols))
    for c in order:
        if c not in cells: continue
        row = []
        for col in cols:
            vs = [cells[c].get((col, t)) for t in ("c2b0", "c2", "c2x")]
            row.append(" / ".join(v for v in vs if v) or "–")
        print(f"| {c} | " + " | ".join(row) + " |")
