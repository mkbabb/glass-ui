# fold-table.py: the dwell fold's cells, a row per cell and a column per run (engine, scheme, motion), each
# entry the lane's round-8 cure (tree k8) / the assembled head (tree stack), in the lane's own words
# (dock-linger tools/critic-r8/table.py's fmt). Reads the lane's readings/critic-r8/*.json and readings/fold/*.json.
import glob, json
src = open("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/tools/critic-r8/table.py").read()
fmt_src = src[: src.index("cols, rows = [], {}")]
ns = {}
exec(fmt_src, ns)
fmt = ns["fmt"]
LANE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/readings/critic-r8/"
HEAD = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/readings/fold/"
cols, rows = [], {}
for path in sorted(glob.glob(LANE + "*.json")) + sorted(glob.glob(HEAD + "*.json")):
    d = json.load(open(path))
    for r in d["results"]:
        col = f"{d['engine']}, {r['scheme']}, {r['motion']}"
        if col not in cols: cols.append(col)
        tree = r["tree"].rsplit("/", 1)[-1]
        rows.setdefault(r["cell"], {}).setdefault(col, {})[tree] = r
print("| cell | " + " | ".join(cols) + " |")
print("| --- |" + " --- |" * len(cols))
diff = []
for cell, byc in rows.items():
    out = []
    for c in cols:
        t = byc.get(c, {})
        k, h = fmt(t.get("k8")), fmt(t.get("stack"))
        out.append("not run" if k is None and h is None else f"{k or 'not run'} / {h or 'not run'}")
    print(f"| {cell} | " + " | ".join(out) + " |")
