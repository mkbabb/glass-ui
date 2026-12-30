"""census.py [name ...]: every line at each site's refs that names something this lane changes.
Reads whole tags, split over lines or not, with git grep and git show; writes nothing into a site.
Prints a table of counts; --lines prints each line. readings/census.txt holds both."""
import re, subprocess, sys, pathlib
P = pathlib.Path("/Users/mkbabb/Programming")
REFS = [("atlas", "atlas", ["u/o95-r13-latch-atlas", "u/r13-k3-atlas", "u/o95-r13-atlas"]),
        ("sci-report", "sci-report", ["u/school-grades-p3", "u/school-grades-sci", "u/eddiediff-readers", "u/o95-r13-latch-sci", "u/o95-r13-sci"]),
        ("value.js", "value.js", ["val-431", "origin/master"]),
        ("keyframes.js", "keyframes.js", ["kf662", "origin/master"]),
        ("fourier", "fourier-analysis", ["f62g", "origin/master"]),
        ("daraksha", "daraksha", ["origin/master"]),
        ("gaggle", "gaggle", ["site-r-w6", "tranche-c"]),
        ("Home Assistant", "hassio-config", ["apx/regain-w13", "master"]),
        ("slides", "slides", ["npig"]),
        ("the invitation", "wedding", ["refine", "notes-1223"]),
        ("speedtest", "speedtest", ["glass-10.1"]),
        ("parkway", "parkway", ["npig/v3"]),
        ("gregg", "gregg", [None])]
EXT = ["*.vue", "*.ts", "*.tsx", "*.mts", "*.js", "*.mjs", "*.css", "*.html"]
SKIP = re.compile(r"(^|/)(docs|bench/paired|node_modules|dist[^/]*|vendor|\.claude|archive)/|\.min\.|www/|MIGRATION|CHANGELOG")
WORDS = r"SegmentedTabs|segmented-tab|ToggleGroup|toggle-group|<Card|h\(Card|h\(Chip|<Chip|Chip,|card-fill|glass-chip--cell|selection-tone|toggle-tint|aria-pressed"
def git(repo, *a):
    return subprocess.run(["git", "-C", str(P / repo), *a], capture_output=True, text=True, errors="replace")
def files(repo, ref):
    if ref is None: r = git(repo, "grep", "-lE", "--no-index", "--exclude-standard", WORDS, "--", *EXT).stdout.split("\n"); return [f for f in r if f and not SKIP.search(f)]
    r = git(repo, "grep", "-lE", WORDS, ref, "--", *EXT)
    if r.returncode > 1: raise SystemExit(f"{repo} {ref}: {r.stderr}")
    fs = [f.split(":", 1)[1] for f in r.stdout.split("\n") if f]; return [f for f in fs if not SKIP.search(f)]
def text(repo, ref, f): return (P / repo / f).read_text(errors="replace") if ref is None else git(repo, "show", f"{ref}:{f}").stdout
def tags(t, name):
    """(offset, attribute text) of each <name ...> opening tag, quotes honoured"""
    for m in re.finditer(rf"<{name}(?=[\s/>])", t):
        i, q = m.end(), None
        while i < len(t):
            c = t[i]
            if q: q = None if c == q else q
            elif c in "\"'": q = c
            elif c == ">": break
            i += 1
        yield m.start(), t[m.end():i]
def attr(a, n): return re.search(rf"(?:^|\s)(?::|v-bind:|v-model:)?{n}(?:[=\s/]|$)", a)
def value(a, n):
    m = re.search(rf"(?:^|\s):?{n}=\"([^\"]*)\"", a); return m.group(1) if m else None
def scan(f, t):
    line = lambda o: t.count("\n", 0, o) + 1
    out = []
    add = lambda k, o, s="": out.append((k, line(o), s or t.split("\n")[line(o) - 1].strip()[:150]))
    for o, a in tags(t, "Card"):
        if attr(a, "selected"): add("Card selected", o)
        if attr(a, "role") or attr(a, "tabindex"): add("Card role or tabindex", o)
    for m in re.finditer(r"h\(\s*Card\s*,\s*\{[^}]*\b(selected|role|tabindex)\b", t): add("Card selected" if m.group(1) == "selected" else "Card role or tabindex", m.start())
    for o, a in tags(t, "Chip"):
        if (value(a, "shape") or "").strip("'") == "cell": add("Chip cell", o)
    if "Chip" in t:
        for m in re.finditer(r"shape:\s*[\"']cell[\"']|glass-chip--cell", t): add("Chip cell", m.start())
    for m in re.finditer(r"--card-fill|\.card\[(?:role|data-selected)", t): add("Card's option styles", m.start())
    for o, a in list(tags(t, "SegmentedTabs")) + list(tags(t, "segmented-tabs")):
        s, v = value(a, "semantics"), value(a, "variant") or "pill"
        add("strip", o, f"variant={v} semantics={s} options={value(a, 'options')} aria-label={'yes' if attr(a, 'aria-label') or attr(a, 'ariaLabel') else 'NO'}")
    names_strip = re.search(r"SegmentedTabs|segmented-tab", t)
    if names_strip or re.search(r"\.(test|spec)\.|e2e", f):
        for m in re.finditer(r"\[aria-(?:pressed|selected)[^\]]*\]|[\"']aria-(?:pressed|selected)[\"']|\[role=[\"'\\]*(?:tab|tablist|group)\b[^\]]*\]|ByRole\(\s*[\"'](?:tab|tablist|group|button)[\"']", t):
            if names_strip or "button" not in m.group(0): add("strip role read" if names_strip else "role read in a test", m.start())
    if names_strip:
        for m in re.finditer(r"\bcontrols\s*:", t): add("strip option controls", m.start())
    for o, a in tags(t, "ToggleGroup"): add("ToggleGroup", o, f"type={value(a, 'type')} shape={value(a, 'shape')} class={value(a, 'class')}")
    if re.search(r"ToggleGroup|toggle-group", t):
        for m in re.finditer(r"data-\[state=on\]|\[data-state=[\"'\\]*on[\"'\\]*\]", t): add("item on-state paint", m.start())
        for m in re.finditer(r"toggle-group__item", t): add("item class named", m.start())
        for m in re.finditer(r"\.[\w-]+[^{};\n]*::(?:before|after)", t): add("pseudo-element beside a group", m.start())
    for m in re.finditer(r"--(?:selection-tone|toggle-tint)", t): add("tone set", m.start())
    return out
if __name__ == "__main__":
    want = [a for a in sys.argv[1:] if not a.startswith("--")]; T = {}; L = []; keys = []
    for site, repo, refs in REFS:
        if want and site not in want: continue
        for ref in refs:
            sha = git(repo, "log", "-1", "--format=%h %cd", "--date=format:%m-%d %H:%M", ref).stdout.strip() if ref else "working tree"
            col = f"{site} {ref or ''} {sha}"; T[col] = {}
            for f in files(repo, ref):
                for k, n, s in scan(f, text(repo, ref, f)):
                    T[col][k] = T[col].get(k, 0) + 1; keys += [k] if k not in keys else []; L.append(f"{col.split(' ')[0]}|{ref}|{k}|{f}:{n}|{s}")
    for c, v in T.items(): print(c, "::", ", ".join(f"{k} {n}" for k, n in v.items()) or "none")
    if "--lines" in sys.argv: print("\n".join(L))
