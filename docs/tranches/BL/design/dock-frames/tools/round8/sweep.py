"""sweep.py <glass-tree> <repo|tree> [<ref>]: every line that reads a glass spring curve or a glass
spring clock, by its own name or through any alias of it, glass's or the site's, at any depth.

The aliases are not listed by hand. They are read from the glass tree's own declarations
(`--x: <value>;` in src/**/*.css and *.vue): a custom property is a curve alias of row R when one
of its values is `var(Y)` or `var(Y, ...)` (or a fallback `var(--knob, var(Y))`) with Y the row's
curve `--spring-R` or a curve alias of R; it is a clock alias of R when one of its values reads
`--spring-R-duration`, `--spring-R-settle` or a clock alias of R anywhere in it (a `calc()` of one
is marked derived). The exit clocks (`--spring-R-exit-duration`) keep their lengths and are left
out. The site's own aliases are found the same way in the site's declarations, by `git grep` at
<ref> (no working tree is read), and followed to a fixpoint.

Each reading line prints as `path:line: [curve R | clock R] <text>`, with `own` where a curve's
segment names its own row's clock. With no <ref>, <repo|tree> is a directory read from disk (glass's
own src/ and demo/)."""
import os, re, subprocess, sys

ROWS = ("press", "present", "dock", "panel", "bloom", "world")
DECL = re.compile(r"(--[a-zA-Z0-9_-]+)\s*:\s*([^;{}]+)")
VAR = re.compile(r"var\(\s*(--[a-zA-Z0-9_-]+)")
EXCL = [":!**/node_modules/**", ":!**/dist/**", ":!**/*.min.*", ":!**/*.lock", ":!**/package-lock.json",
        ":!**/pnpm-lock.yaml", ":!**/*.map", ":!**/*.md", ":!docs/**", ":!**/docs/**", ":!**/www/glass/**",
        ":!bench/**", ":!www/**", ":!**/*.json", ":!**/*.snap", ":!**/CHANGELOG*", ":!**/MIGRATION*"]


def glass_decls(tree):
    out = []
    for d in ("src",):
        for dp, _, fn in os.walk(os.path.join(tree, d)):
            for f in fn:
                if f.endswith((".css", ".vue")):
                    text = open(os.path.join(dp, f), errors="ignore").read()
                    text = re.sub(r"/\*.*?\*/", lambda m: " " * len(m.group(0)), text, flags=re.S)
                    for m in DECL.finditer(text):
                        out.append((m.group(1), re.sub(r"\s+", " ", m.group(2).strip())))
    return out


def resolve(decls, curve, clock):
    """Grow the curve and clock alias maps from (name, value) declarations, to a fixpoint."""
    changed = True
    while changed:
        changed = False
        for name, value in decls:
            if re.fullmatch(r"--spring-(%s)(-[a-z-]+)?" % "|".join(ROWS), name):
                continue
            refs = VAR.findall(value)
            # a curve alias: the value is a var() of a curve (its fallback may be one too)
            if value.startswith("var(") and name not in curve:
                for r in refs:
                    if r in curve:
                        curve[name] = (curve[r][0], "alias" if refs[0] == r else "fallback")
                        changed = True
                        break
            if name not in clock:
                for r in refs:
                    if r in clock:
                        derived = not re.fullmatch(r"var\(\s*%s\s*(,.*)?\)" % re.escape(r), value)
                        clock[name] = (clock[r][0], "derived" if derived or clock[r][1] == "derived" else "alias")
                        changed = True
                        break


def roots():
    curve = {f"--spring-{r}": (r, "row") for r in ROWS}
    clock = {}
    for r in ROWS:
        clock[f"--spring-{r}-duration"] = (r, "row")
        clock[f"--spring-{r}-settle"] = (r, "row")
    return curve, clock


def git_lines(repo, ref, pat):
    res = subprocess.run(["git", "-C", repo, "grep", "-n", "-I", "-P", "-e", pat, ref, "--", "."] + EXCL,
                         capture_output=True, text=True)
    for line in res.stdout.splitlines():
        try:
            _, path, num, body = line.split(":", 3)
        except ValueError:
            continue
        yield path, int(num), body


def disk_lines(tree, pat):
    rx = re.compile(pat)
    for d in ("src", "demo"):
        for dp, _, fn in os.walk(os.path.join(tree, d)):
            if "node_modules" in dp:
                continue
            for f in fn:
                if not f.endswith((".css", ".vue", ".ts", ".tsx", ".js", ".mjs")):
                    continue
                p = os.path.join(dp, f)
                for i, body in enumerate(open(p, errors="ignore"), 1):
                    if rx.search(body):
                        yield os.path.relpath(p, tree), i, body.rstrip("\n")


def main():
    gtree, target = sys.argv[1], sys.argv[2]
    ref = sys.argv[3] if len(sys.argv) > 3 else None
    curve, clock = roots()
    resolve(glass_decls(gtree), curve, clock)
    glass_curve, glass_clock = dict(curve), dict(clock)
    lines = (lambda pat: git_lines(target, ref, pat)) if ref else (lambda pat: disk_lines(target, pat))
    if ref:  # the site's own aliases, to a fixpoint
        for _ in range(6):
            names = "|".join(map(re.escape, sorted({**curve, **clock}, key=len, reverse=True)))
            decls = []
            for _, _, body in lines(r"--[a-zA-Z0-9_-]+\s*:\s*[^;]*var\(\s*(%s)(?![-a-zA-Z0-9_])" % names):
                decls += [(m.group(1), re.sub(r"\s+", " ", m.group(2).strip())) for m in DECL.finditer(body)]
            n = len(curve) + len(clock)
            resolve(decls, curve, clock)
            if len(curve) + len(clock) == n:
                break
    def fmt(d, base):
        return ", ".join(f"{k}={v[0]}{'' if v[1] in ('alias', 'row') else ' ' + v[1]}"
                         for k, v in sorted(d.items()) if k not in base)
    r0c, r0k = roots()
    print("glass curve aliases:", fmt(glass_curve, r0c))
    print("glass clock aliases:", fmt(glass_clock, r0k))
    if ref:
        print("site curve aliases:", fmt(curve, glass_curve))
        print("site clock aliases:", fmt(clock, glass_clock))
    names = sorted({**curve, **clock}, key=len, reverse=True)
    pat = r"(%s)(?![-a-zA-Z0-9_])" % "|".join(map(re.escape, names))
    rx = re.compile(pat)
    for path, num, body in lines(pat):
        tags = []
        for m in rx.finditer(body):
            n = m.group(1)
            if n in curve:
                row = curve[n][0]
                seg = re.split(r"[,;{}]", body[m.start():])[0] + body[:m.start()].split(",")[-1]
                own = any(clock.get(c, (None,))[0] == row and clock[c][1] != "derived"
                          for c in VAR.findall(seg)) or re.search(r"--spring-%s-(duration|settle)" % row, seg)
                tags.append(f"curve {row}{' own' if own else ''}")
            else:
                tags.append(f"clock {clock[n][0]}{' ' + clock[n][1] if clock[n][1] == 'derived' else ''}")
        print(f"{path}:{num}: [{'; '.join(dict.fromkeys(tags))}] {body.strip()[:220]}")


main()
