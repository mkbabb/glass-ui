# compare-builds.py <probe.json> <build A> <build B> [n]: pairs one record's rows of two builds by
# cell, pass and case, numbers within 0.5 px (and inside strings) counting as equal, frame counts
# and the wrapper's style left out, and prints the count the same and the first n that differ.
# Run with python3 -I.
import json, sys, re
f, x, y = sys.argv[1], sys.argv[2], sys.argv[3]
lim = int(sys.argv[4]) if len(sys.argv) > 4 else 40
rows = json.load(open(f))["rows"]
def key(r): return tuple(str(r.get(k)) for k in ("cell", "pass", "case", "narrowed", "by"))
SKIP = {"frames", "build", "t", "ms", "times", "samples", "wrap", "wraps"}
def eq(a, b):
    if isinstance(a, (int, float)) and isinstance(b, (int, float)): return abs(a - b) <= 0.5
    if isinstance(a, dict) and isinstance(b, dict): return all(eq(a.get(k), b.get(k)) for k in set(a) | set(b) if k not in SKIP)
    if isinstance(a, list) and isinstance(b, list): return len(a) == len(b) and all(eq(p, q) for p, q in zip(a, b))
    if isinstance(a, str) and isinstance(b, str):
        na = re.findall(r"-?\d+(?:\.\d+)?", a); nb = re.findall(r"-?\d+(?:\.\d+)?", b)
        if re.sub(r"-?\d+(?:\.\d+)?", "#", a) == re.sub(r"-?\d+(?:\.\d+)?", "#", b) and len(na) == len(nb):
            return all(abs(float(p) - float(q)) <= 0.5 for p, q in zip(na, nb))
    return a == b
X = {key(r): r for r in rows if r.get("build") == x}; Y = {key(r): r for r in rows if r.get("build") == y}
same = 0; diffs = []
for k, r in X.items():
    s = Y.get(k)
    if s is None: diffs.append((k, "unmatched")); continue
    d = {fl: (r.get(fl), s.get(fl)) for fl in set(r) | set(s) if fl not in SKIP and not eq(r.get(fl), s.get(fl))}
    if d: diffs.append((k, d))
    else: same += 1
print(f"{f.split('/')[-1]} {x} vs {y}: {same} same, {len(diffs)} differ of {len(X)}")
for k, d in diffs[:lim]:
    print("  ", " | ".join(c for c in k if c != "None"), json.dumps(d, separators=(",", ":"))[:600])
