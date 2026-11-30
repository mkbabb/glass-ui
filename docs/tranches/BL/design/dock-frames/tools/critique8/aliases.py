"""aliases.py <root> [<dir>...]: every custom property that resolves, through any number of
var() hops, to a glass spring curve (`var(--spring-<row>)`), and every line that reads one,
with the row. Lines that read a row's own `-duration` beside it are marked own."""
import os, re, sys
ROWS = "press|present|dock|panel|bloom|world"
root = sys.argv[1]; dirs = sys.argv[2:] or ["src", "demo"]
files = []
for d in dirs:
    for dp, dn, fn in os.walk(os.path.join(root, d)):
        dn[:] = [x for x in dn if x not in ("node_modules", "dist", "slim-dist")]
        files += [os.path.join(dp, f) for f in fn if f.endswith((".css", ".vue", ".ts", ".scss"))]
decl = {}
for f in files:
    for m in re.finditer(r"(--[a-z0-9-]+)\s*:\s*([^;{}]+);", open(f, errors="ignore").read()):
        decl.setdefault(m.group(1), set()).add(m.group(2).strip())
curve = {}
def row_of(v, seen):
    m = re.fullmatch(r"var\(--spring-(%s)\)" % ROWS, v)
    if m: return m.group(1)
    m = re.fullmatch(r"var\((--[a-z0-9-]+)(?:\s*,\s*[^)]*)?\)", v)
    if m and m.group(1) not in seen:
        for vv in decl.get(m.group(1), ()):
            r = row_of(vv, seen | {m.group(1)})
            if r: return r
    return None
for name, vals in decl.items():
    for v in vals:
        r = row_of(v, {name})
        if r: curve[name] = r
print("aliases:", ", ".join(f"{k}={v}" for k, v in sorted(curve.items())))
pat = re.compile(r"var\(--spring-(%s)\)|var\((%s)(?![-a-z0-9])" % (ROWS, "|".join(map(re.escape, sorted(curve, key=len, reverse=True)))))
for f in sorted(files):
    rel = os.path.relpath(f, root)
    for i, line in enumerate(open(f, errors="ignore").read().split("\n"), 1):
        s = line.strip()
        if s.startswith(("//", "*", "/*")): continue
        for m in pat.finditer(line):
            row = m.group(1) or curve[m.group(2)]
            if re.match(r"\s*--[a-z0-9-]+\s*:\s*var\([^)]*\)\s*;\s*$", line): break
            own = bool(re.search(r"--spring-%s-duration" % row, line))
            print(f"{rel}:{i}: [{row}{' own' if own else ''}] {s[:170]}")
            break
