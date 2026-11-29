# compare-records.py <mine.json> <the record's.json> [n]: pairs two runs of one probe by cell, pass,
# case and build, numbers within 0.5 px counting as equal and frame counts left out, and prints
# the count the same and the first n that differ. Run with python3 -I.
import json, sys, re
a, b = sys.argv[1], sys.argv[2]
A = json.load(open(a))["rows"]; B = json.load(open(b))["rows"]
def key(r):
    return tuple(str(r.get(k)) for k in ("cell", "pass", "case", "build", "narrowed", "phase", "by"))
SKIP = {"frames", "t", "ms", "times", "elapsed", "arrive", "trace", "samples"}
def eq(x, y):
    if isinstance(x, (int, float)) and isinstance(y, (int, float)):
        return abs(x - y) <= 0.5
    if isinstance(x, dict) and isinstance(y, dict):
        return all(eq(x.get(k), y.get(k)) for k in set(x) | set(y) if k not in SKIP)
    if isinstance(x, list) and isinstance(y, list):
        return len(x) == len(y) and all(eq(p, q) for p, q in zip(x, y))
    if isinstance(x, str) and isinstance(y, str):
        nx = re.findall(r"-?\d+(?:\.\d+)?", x); ny = re.findall(r"-?\d+(?:\.\d+)?", y)
        if re.sub(r"-?\d+(?:\.\d+)?", "#", x) == re.sub(r"-?\d+(?:\.\d+)?", "#", y) and len(nx) == len(ny):
            return all(abs(float(p) - float(q)) <= 0.5 for p, q in zip(nx, ny))
    return x == y
mb = {}
for r in B: mb.setdefault(key(r), []).append(r)
same = diff = miss = 0
out = []
for r in A:
    k = key(r)
    if k not in mb: miss += 1; out.append(("missing", k)); continue
    s = mb[k].pop(0) if mb[k] else None
    if s is None: miss += 1; continue
    d = [f for f in set(r) | set(s) if f not in SKIP and not eq(r.get(f), s.get(f))]
    if d: diff += 1; out.append(("diff", k, {f: (r.get(f), s.get(f)) for f in d}))
    else: same += 1
print(f"{a.split('/')[-1]}: {same} same, {diff} differ, {miss} unmatched of {len(A)}")
for o in out[: int(sys.argv[3]) if len(sys.argv) > 3 else 40]:
    print("  ", json.dumps(o, separators=(",", ":"))[:400])
