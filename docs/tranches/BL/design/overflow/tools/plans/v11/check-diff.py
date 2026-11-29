# check-diff.py <a.json> <b.json>: pairs two check-overflow.mjs records by route and cell and
# prints each fault reading that is in one and not the other (dock ids, which count mounts,
# are taken out), then the totals. Run with python3 -I.
import json, re, sys
from urllib.parse import urlparse


def load(p):
    out = {}
    for page in json.load(open(p))["pages"]:
        key = (urlparse(page["url"]).path, page["cell"])
        faults = []
        for r in page["readings"]:
            for f in r["faults"]:
                faults.append(re.sub(r"glass-dock-v-\d+", "glass-dock-v-N", f"{r['label']}: ({f['class']}) {f['what']}"))
        out[key] = sorted(faults)
    return out


a, b = load(sys.argv[1]), load(sys.argv[2])
na = sum(map(len, a.values())); nb = sum(map(len, b.values()))
for k in sorted(set(a) | set(b)):
    x, y = a.get(k, []), b.get(k, [])
    for f in x:
        if f not in y:
            print(f"{k[0]} {k[1]}  only in A: {f}")
    for f in y:
        if f not in x:
            print(f"{k[0]} {k[1]}  only in B: {f}")
print(f"A {na} fault readings on {len(a)} page readings; B {nb} on {len(b)}")
