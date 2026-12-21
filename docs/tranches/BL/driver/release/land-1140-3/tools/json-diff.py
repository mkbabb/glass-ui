# json-diff.py <a.json> <b.json> [key]: every leaf under `cells` (or [key]) that differs
# between two readings, with its two values.
import json, sys
a = json.load(open(sys.argv[1])); b = json.load(open(sys.argv[2])); key = sys.argv[3] if len(sys.argv) > 3 else "cells"
def leaves(x, path=""):
    if isinstance(x, dict):
        for k, v in x.items(): yield from leaves(v, f"{path}/{k}")
    elif isinstance(x, list):
        for i, v in enumerate(x): yield from leaves(v, f"{path}[{i}]")
    else:
        yield path, x
la, lb = dict(leaves(a[key])), dict(leaves(b[key]))
diff = [(k, la.get(k), lb.get(k)) for k in sorted(set(la) | set(lb)) if la.get(k) != lb.get(k)]
print(f"{len(la)} leaves and {len(lb)}; {len(diff)} differ")
for d in diff[:40]: print(*d)
