"""clocks.py <glass-tree> <repo> <ref>: glass's custom properties that resolve, through any
number of var() hops, to a spring row's clock (`--spring-<row>-duration` or `-settle`, the
exit clocks left out), with the row; then every line at <ref> in <repo> (git grep, no working
tree) that reads one of them, or the site's own alias of one, other than the row's own
`-duration`/`-settle` (read directly, which the earlier rounds' sweeps cover)."""
import os, re, subprocess, sys
tree, repo, ref = sys.argv[1:4]
ROWS = "press|present|dock|panel|bloom|world"
decl = {}
for d in ("src",):
    for dp, dn, fn in os.walk(os.path.join(tree, d)):
        for f in fn:
            if f.endswith((".css", ".vue")):
                for m in re.finditer(r"(--[a-z0-9-]+)\s*:\s*([^;{}]+);", open(os.path.join(dp, f), errors="ignore").read()):
                    decl.setdefault(m.group(1), set()).add(re.sub(r"\s+", " ", m.group(2).strip()))
def row_of(v, seen):
    m = re.fullmatch(r"var\(--spring-(%s)-(?:duration|settle)\)" % ROWS, v)
    if m: return m.group(1)
    m = re.fullmatch(r"var\((--[a-z0-9-]+)\)", v)
    if m and m.group(1) not in seen:
        for vv in decl.get(m.group(1), ()):
            r = row_of(vv, seen | {m.group(1)})
            if r: return r
    return None
clock = {}
for k, vals in decl.items():
    if k.startswith("--spring-"): continue
    for v in vals:
        r = row_of(v, {k})
        if r: clock[k] = r
print("glass clock aliases:", ", ".join(f"{k}={v}" for k, v in sorted(clock.items())))
EXCL = [":!**/node_modules/**", ":!**/dist/**", ":!**/*.min.*", ":!**/package-lock.json", ":!**/www/glass/**", ":!**/*.map", ":!**/*.md", ":!docs/**", ":!**/docs/**"]
def grep(pat):
    r = subprocess.run(["git", "-C", repo, "grep", "-n", "-I", "-P", "-e", pat, ref, "--", "."] + EXCL, capture_output=True, text=True)
    for line in r.stdout.splitlines():
        try: _, p, n, b = line.split(":", 3)
        except ValueError: continue
        yield p, int(n), b
site = {}
names = "|".join(map(re.escape, sorted(clock, key=len, reverse=True)))
for p, n, b in grep(r"(--[a-z0-9-]+)\s*:\s*[^;]*var\((%s)\)" % names):
    for m in re.finditer(r"(--[a-z0-9-]+)\s*:\s*([^;]*)", b):
        for mm in re.finditer(r"var\((--[a-z0-9-]+)\)", m.group(2)):
            if mm.group(1) in clock and m.group(1) not in clock: site[m.group(1)] = clock[mm.group(1)]
print("site aliases:", ", ".join(f"{k}={v}" for k, v in sorted(site.items())))
allc = {**clock, **site}
names = "|".join(map(re.escape, sorted(allc, key=len, reverse=True)))
for p, n, b in grep(r"(%s)(?![-a-z0-9])" % names):
    print(f"{p}:{n}: {b.strip()[:220]}")
