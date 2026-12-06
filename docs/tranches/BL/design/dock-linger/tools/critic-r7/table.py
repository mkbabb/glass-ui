# table.py <json>...: one line per cell, base (k7b0) / cure (k7), from the critic's probe runs.
import json, sys
def fmt(r):
    if r is None: return "-"
    if "error" in r: return "error: " + r["error"][:80]
    if "openAfter8s" in r: return "open" if r["openAfter8s"] else "folded"
    s = ""
    if "escFold" in r: s += f"esc {r['escFold']:.0f}; "
    if "reopened" in r: s += f"{r['ms']:.0f} ms{' +reopen' if r['reopened'] else ''}; "
    ms = r.get("secondMs", r.get("ms")) if "reopened" in r else r.get("ms")
    if ms is None:
        s += f"open (outside {r.get('outsideMs', 0):.0f})" if r.get("outsideMs") is not None else "open"
        if r.get("escapeMs") is not None: s += f" Esc {r['escapeMs']:.0f}"
    else:
        s += f"{ms:,.0f} ms"
    m = r.get("morph")
    if m: s += f" ({m['between']} f" + (f", {m['anims']} a)" if m["between"] == 0 else ")")
    for k in ("afterEsc", "afterKey", "afterFold"):
        if k in r: s += f" [{k} {r[k]}]"; break
    return s
for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"## {path.rsplit('/',1)[-1]} {d['engine']} {d['version']}")
    rows = {}
    for r in d["results"]:
        key = (r["cell"], r["scheme"], r["motion"])
        rows.setdefault(key, {})[r["tree"]] = r
    for (cell, sc, mo), t in rows.items():
        print(f"| {cell} | {sc}/{mo} | {fmt(t.get('k7b0'))} / {fmt(t.get('k7'))} |")
