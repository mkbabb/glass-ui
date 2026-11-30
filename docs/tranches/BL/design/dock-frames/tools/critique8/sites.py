"""sites.py <repo> <ref>: at <ref>, by git grep (no working tree read), every line that names a
glass spring curve: `--spring-<row>` not followed by `-` (CSS var() or a JS string), glass's
curve aliases, and the site's own aliases of either, resolved through any number of hops.
Each line is printed with its row; lines naming the row's own `-duration`/`-settle` are
marked own. Bare JS reads (getPropertyValue, springClock and the like) print as found."""
import re, subprocess, sys
repo, ref = sys.argv[1], sys.argv[2]
EXCL = [":!**/node_modules/**", ":!**/dist/**", ":!**/*.min.*", ":!**/package-lock.json", ":!**/www/glass/**", ":!**/*.map", ":!**/*.lock", ":!**/pnpm-lock.yaml"]
ROWS = "press|present|dock|panel|bloom|world"
GLASS = {"--transition-liquid-spatial": "press", "--vt-ease": "present", "--ease-scroll-spring": "world",
         "--enter-menu-spring": "present", "--enter-overlay-spring": "panel", "--reveal-spring": "present",
         "--route-route-spring": "present", "--route-zoom-spring": "panel", "--route-lateral-spring": "dock",
         "--route-world-spring": "world", "--dock-resize-spring": "dock", "--field-control-ease": "press",
         "--dock-press-spring": "press"}
def grep(pat):
    r = subprocess.run(["git", "-C", repo, "grep", "-n", "-I", "-P", "-e", pat, ref, "--", "."] + EXCL, capture_output=True, text=True)
    out = []
    for line in r.stdout.splitlines():
        try: _, path, num, body = line.split(":", 3)
        except ValueError: continue
        out.append((path, int(num), body))
    return out
alias = dict(GLASS)
for _ in range(4):
    names = "|".join(map(re.escape, sorted(alias, key=len, reverse=True)))
    for path, num, body in grep(r"(--[a-z0-9-]+)\s*:\s*var\((--spring-(%s)|%s)\)" % (ROWS, names)):
        for m in re.finditer(r"(--[a-z0-9-]+)\s*:\s*var\((--[a-z0-9-]+)\)", body):
            tgt = m.group(2)
            mm = re.fullmatch(r"--spring-(%s)" % ROWS, tgt)
            row = mm.group(1) if mm else alias.get(tgt)
            if row and m.group(1) not in alias: alias[m.group(1)] = row
names = "|".join(map(re.escape, sorted(alias, key=len, reverse=True)))
print("aliases:", ", ".join(f"{k}={v}" for k, v in sorted(alias.items()) if k not in GLASS))
for path, num, body in grep(r"--spring-(%s)(?![-a-z0-9])|(%s)(?![-a-z0-9])" % (ROWS, names)):
    s = body.strip()
    m = re.search(r"--spring-(%s)(?![-a-z0-9])" % ROWS, s)
    row = m.group(1) if m else next((alias[n] for n in sorted(alias, key=len, reverse=True) if re.search(re.escape(n) + r"(?![-a-z0-9])", s)), "?")
    own = bool(re.search(r"--spring-%s-(duration|settle)" % row, s))
    print(f"{path}:{num}: [{row}{' own' if own else ''}] {s[:200]}")
