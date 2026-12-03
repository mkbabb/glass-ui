# ctx-compare.py <a.json> [<b.json>]: each cell's status in one or two Playwright JSON reports, and the cells whose
# status differs between them (keyed by describe and test title).
import json, sys

def cells(path):
    out = {}
    def walk(s, trail):
        t = trail + ([s["title"]] if s.get("title") and not s["title"].endswith(".ts") else [])
        for sp in s.get("specs", []):
            for te in sp["tests"]:
                st = te["results"][-1]["status"] if te["results"] else "none"
                out[" > ".join(t + [sp["title"]])] = st
        for ss in s.get("suites", []):
            walk(ss, t)
    for su in json.load(open(path))["suites"]:
        walk(su, [])
    return out

a = cells(sys.argv[1])
if len(sys.argv) < 3:
    for k, v in a.items():
        print(v, "::", k[:170])
    sys.exit(0)
b = cells(sys.argv[2])
same = sum(1 for k in a if b.get(k) == a[k])
print(f"{len(a)} cells / {len(b)} cells; {same} alike")
for k in sorted(set(a) | set(b)):
    if a.get(k) != b.get(k):
        print(a.get(k), "|", b.get(k), "::", k[:170])
