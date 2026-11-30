"""sweep.py <root> [<dir>...]: every place under <dir> (default src, demo) where a glass spring
curve is played, with the length it is played over. A spring curve is `var(--spring-<row>)`,
`--transition-liquid-spatial` or an alias of one (found in the same pass). Each segment of a
transition or animation list (between commas, colons, semicolons and braces) that names a curve
is printed with its durations; a segment that names a curve and no duration (a bare
`*-timing-function`) is printed with the rule block's duration declaration beside it. A line
whose only duration is its own row's `-duration` or `-settle` is left out."""
import os, re, sys

ROWS = "press|present|dock|panel|bloom|world"
CURVE = re.compile(r"var\(--spring-(%s)\)" % ROWS)
root = sys.argv[1]
dirs = sys.argv[2:] or ["src", "demo"]
files = []
for d in dirs:
    for dp, dn, fn in os.walk(os.path.join(root, d)):
        dn[:] = [x for x in dn if x not in ("node_modules", "dist", "slim-dist")]
        for f in fn:
            if f.endswith((".css", ".vue", ".ts")):
                files.append(os.path.join(dp, f))

# pass 1: aliases, `--name: var(--spring-row)` (one level is all the tree uses)
alias = {}
for f in files:
    for m in re.finditer(r"(--[a-z0-9-]+)\s*:\s*var\(--spring-(%s)\)\s*[;)]" % ROWS, open(f, errors="ignore").read()):
        alias[m.group(1)] = m.group(2)
alias["--transition-liquid-spatial"] = "press"
ALIAS = re.compile(r"var\((%s)(?![-a-z0-9])" % "|".join(re.escape(a) for a in sorted(alias, key=len, reverse=True)))
DUR = re.compile(r"var\(--[a-z0-9-]*(?:duration|settle|clock|dur|resize)[a-z0-9-]*\)|calc\([^;{}]*?\)|\b\d*\.?\d+m?s\b")

def own(row, durs):
    return all(re.search(r"--spring-%s-(duration|settle)\b" % row, d) for d in durs) and durs

for f in sorted(files):
    text = open(f, errors="ignore").read()
    rel = os.path.relpath(f, root)
    for i, line in enumerate(text.split("\n"), 1):
        s = line.strip()
        if s.startswith(("//", "*", "/*")):
            continue
        hits = [(m.group(1), m.start()) for m in CURVE.finditer(line)] + [(alias[m.group(1)], m.start()) for m in ALIAS.finditer(line)]
        if not hits:
            continue
        if re.match(r"\s*--[a-z0-9-]+\s*:\s*var\(--spring-(%s)\)\s*;" % ROWS, line):
            continue  # the alias's own declaration
        for seg in re.split(r"[,;{}]", line):
            rows = [m.group(1) for m in CURVE.finditer(seg)] + [alias[m.group(1)] for m in ALIAS.finditer(seg)]
            if not rows:
                continue
            durs = DUR.findall(seg)
            if durs and own(rows[0], durs):
                continue
            print(f"{rel}:{i}: [{rows[0]}] {seg.strip()[:150]}  || durations: {durs or '(none in segment)'}")
