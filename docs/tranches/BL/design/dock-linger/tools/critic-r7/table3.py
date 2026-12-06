# table3.py <json>: one line per cell, base (k7b0) / cure (k7) / probe (k7h), for matrix2's runs.
import json, sys, importlib.util
spec = importlib.util.spec_from_file_location("t", sys.argv[0].replace("table3.py", "table.py"))
src = open(sys.argv[0].replace("table3.py", "table.py")).read().split("for path in sys.argv[1:]:")[0]
ns = {}; exec(src, ns); fmt = ns["fmt"]
d = json.load(open(sys.argv[1]))
print(f"## {sys.argv[1].rsplit('/',1)[-1]} {d['engine']} {d['version']}")
rows = {}
for r in d["results"]:
    rows.setdefault((r["cell"], r["scheme"], r["motion"]), {})[r["tree"]] = r
for (cell, sc, mo), t in rows.items():
    print(f"| {cell} | {sc}/{mo} | {fmt(t.get('k7b0'))} / {fmt(t.get('k7'))} / {fmt(t.get('k7h'))} |")
