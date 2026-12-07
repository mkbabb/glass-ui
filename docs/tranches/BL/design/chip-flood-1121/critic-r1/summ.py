# summ.py <reads.json> <cell>: the words or forced cell, per Chip, as "best/worst letter pixel" per
# third of its content box, for each tree read.
import json, sys
d = json.load(open(sys.argv[1])); cell = sys.argv[2]
rows = d["cells"][cell]; trees = []; keys = []
for r in rows:
    if r["tree"] not in trees: trees.append(r["tree"])
    if r["k"] not in keys: keys.append(r["k"])
print(d["engine"], d.get("version"), cell)
for scheme in ("light", "dark"):
    print(" ", scheme, " | ".join(trees))
    for k in keys:
        out = []
        for t in trees:
            r = [x for x in rows if x["tree"] == t and x["scheme"] == scheme and x["k"] == k]
            if not r: out.append("-"); continue
            out.append(" ".join(f'{x["cr"]:.2f}/{x["worst"] if x["worst"] is not None else "-"}' if x else "-" for x in r[0]["thirds"]))
        print(f"    {k:13s}", " | ".join(out))
