# table.py <json>...: one row per cell, a column per run (engine, scheme, motion), each entry
# base (k7b0) / cure (k7h), or the cure alone where the base was not read. Times run from the
# leave (or the key, Escape, the pick, Done) to the class change that starts the fold.
import json, sys
def fmt(r):
    if r is None: return None
    if "error" in r: return "error: " + r["error"][:60]
    if "openAfter8s" in r: return "open" if r["openAfter8s"] else "folded"
    s = ""
    if r.get("cell") == "esctab":
        e = r.get("escFold")
        s += (f"Esc {e:.0f} ms" if e is not None else "Esc: open") + (" +reopen" if r.get("reopened") else "") + "; "
    elif "escFold" in r and r["escFold"] is not None: s += f"Esc {r['escFold']:.0f} ms; "
    if "reopened" in r and r.get("cell") != "esctab":
        s += f"{r['ms']:,.0f} ms{' +reopen' if r['reopened'] else ''}; " if r.get("ms") is not None else "open; "
        ms = r.get("secondMs")
    else:
        ms = r.get("ms")
    if ms is None:
        s += f"open (outside {r['outsideMs']:.0f})" if r.get("outsideMs") is not None else "open"
        if r.get("escapeMs") is not None: s += f" Esc {r['escapeMs']:.0f}"
    else:
        s += f"{ms:,.0f} ms"
    m = r.get("morph")
    if m: s += f" ({m['between']} f" + (f", {m['anims']} a)" if m["between"] == 0 else ")")
    if r.get("tabScript"): s += " [Home focused by script after the Tab]"
    if r.get("cell") in ("tabpers",) and r.get("afterTab") and r["afterTab"] != "dock2:Home": s += f" [Tab reached {r['afterTab']}]"
    return s
cols, rows = [], {}
for path in sys.argv[1:]:
    d = json.load(open(path))
    eng = d["engine"] + " " + d["version"]
    for r in d["results"]:
        col = f"{eng}, {r['scheme']}, {r['motion']}"
        if col not in cols: cols.append(col)
        rows.setdefault(r["cell"], {}).setdefault(col, {})[r["tree"]] = r
print("| cell | " + " | ".join(cols) + " |")
print("| --- |" + " --- |" * len(cols))
for cell, byc in rows.items():
    out = []
    for c in cols:
        t = byc.get(c, {})
        b, k = fmt(t.get("k7b0")), fmt(t.get("k7h"))
        out.append("not run" if b is None and k is None else (k if b is None else f"{b} / {k if k is not None else 'not run'}"))
    print(f"| {cell} | " + " | ".join(out) + " |")
