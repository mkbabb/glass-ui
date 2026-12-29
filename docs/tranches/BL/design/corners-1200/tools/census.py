"""census.py <out.tsv>: one line a hit for every name and value this lane removes or changes, at each ref in refs.txt.

Columns: site, ref, sha, key, file, line, kind (code|comment|test), text. Chip tags are read whole, across lines.
"""
import re, subprocess, sys
from pathlib import Path
H = Path(__file__).parent; P = Path("/Users/mkbabb/Programming")
K = {
 "--radius-bar": r"--radius-bar\b", "data-shape=bar": r"data-shape=[\\\"']*bar\b", "useBarShape": r"\buseBarShape\b",
 "--radius-strip": r"--radius-strip\b", "--radius-panel": r"--radius-panel\b", "rounded-panel": r"\brounded-(?:[trblse]{1,2}-)?panel\b",
 "--radius-xl": r"--radius-xl\b", "rounded-xl": r"\brounded-(?:[trblse]{1,2}-)?xl\b",
 "--radius-badge": r"--radius-badge\b|\brounded-badge\b", "--radius-tab": r"--radius-tab\b|\brounded-tab\b",
 "--radius-button": r"--radius-button\b|\brounded-button\b", "--radius-dialog": r"--radius-dialog\b|\brounded-dialog\b",
 "--radius": r"--radius(?![-\w])", "rounded (bare)": r"(?<![\w\-./$`])rounded(?=[\s\"'`]*(?:[\"'`]|\s+[a-z\-:\[]+[\w\-/.\[\]:]*))(?![-\w:=])", "--radius-lg": r"--radius-lg\b|\brounded-(?:[trblse]{1,2}-)?lg\b",
 "--radius-xs": r"--radius-xs\b|\brounded-(?:[trblse]{1,2}-)?xs\b",
 "--radius-sm/md/2xl/3xl": r"--radius-(?:sm|md|2xl|3xl)\b",
 "shadow-scale": r"(?<!text-)(?<!drop-)\bshadow-(?:2xs|xs|sm|md|lg|xl|2xl)\b", "controlSizeClass": r"\bcontrolSizeClass\b",
 "ChipMode": r"\bChipMode\b", "data-mode chip": r"data-mode[\\\"']*\s*[=:]\s*[\\\"']*(?:static|selectable|action|removable)\b", # a selector or a read that names the attribute and no value: a hit may be a site's own attribute, so each one is read
 "data-mode bare": r"\[data-mode\]|(?:get|has|set|toggle|remove)Attribute\([\"'`]data-mode[\"'`]|\bdataset\.mode\b|toHaveAttribute\([\"']data-mode",
 "glass-chip__remove in a test": r"glass-chip__remove|name:\s*[`\"'/^]*[Rr]emove\b",
 "glass-chip--pill": r"glass-chip--pill|chipAttrs\(\s*[\"']pill|chipVariants\(",
 "h-mode": r"\bmode:\s*[\"'](?:static|selectable|action|removable)[\"']", "glass-fill-tinted": r"--glass-fill-tinted\b",
 "Card corner": r"\bcorner=[\"']|data-corner=[\\\"']*room|\bCardCorner\b|\bcorner:\s*[\"']room", "--radius-control": r"--radius-control\b",
}
EXC = [":!docs", ":!**/docs/**", ":!*.md", ":!**/dist/**", ":!dist-*", ":!**/*.map", ":!**/*.min.*", ":!**/*.lock", ":!**/*.tsv", ":!**/*.json", ":!**/*.svg", ":!**/*.log", ":!**/*.txt",
       ":!**/custom_components/**/*.js", ":!**/www/**", ":!www/**", ":!bench/**", ":!**/*.html.gz", ":!**/node_modules/**", ":!node_modules"]
ANY = "[Rr]emove|radius|rounded-|shadow-(2xs|xs|sm|md|lg|xl|2xl)|data-shape|useBarShape|controlSizeClass|[Cc]hip|data-mode|mode:|glass-fill-tinted|[Cc]orner"
def git(*a, cwd):
    r = subprocess.run(["git", "-C", str(cwd), *a], capture_output=True, text=True, errors="replace")
    if r.returncode > 1: raise SystemExit(f"{cwd} {a[:4]}: {r.stderr[:300]}")
    return r.stdout
def spans(src, f):
    pats = [r"/\*.*?\*/"] + ([] if f.endswith(".css") else [r"<!--.*?-->", r"(?m)(?<![:\"'])//[^\n]*"])
    if f.endswith((".py", ".yaml", ".yml", ".sh")): pats = [r"(?m)#[^\n]*"]
    return [m.span() for p in pats for m in re.finditer(p, src, re.S)]
out = []
def scan(site, ref, sha, f, src):
    cs = spans(src, f); starts = [0] + [m.end() for m in re.finditer("\n", src)]
    import bisect
    test = bool(re.search(r"(^|/)(tests?|e2e|__tests__|witness)/|\.(spec|test)\.", f))
    def add(k, i):
        n = bisect.bisect_right(starts, i); line = src[starts[n-1]:].split("\n", 1)[0].strip()[:220].replace("\t", " ")
        kind = "comment" if any(a <= i < b for a, b in cs) else "test" if test else "code"
        if k != "rounded (bare)" or kind != "comment": out.append((site, ref, sha, k, f, str(n), kind, line))
    for k, p in K.items():
        seen = set()
        for m in re.finditer(p, src):
            n = bisect.bisect_right(starts, m.start())
            if n not in seen: seen.add(n); add(k, m.start())
    for m in re.finditer(r"<(?:Glass)?Chip\b(?:[^<>\"]|\"[^\"]*\")*>", src):
        for a in re.finditer(r"\s:?(mode|shape)=|@remove\b", m.group()): add("Chip tag " + (a.group(1) or "@remove"), m.start() + a.start() + 1)
        add("Chip tag", m.start())
for row in (H / "refs.txt").read_text().split("\n"):
    if not row.strip(): continue
    site, repo, ref = row.split(); cwd = P / repo
    sha = git("rev-parse", "--short", ref, cwd=cwd).strip()
    files = git("grep", "-IlE", ANY, ref, "--", ".", *EXC, cwd=cwd).split("\n")
    for f in filter(None, files):
        f = f[len(ref) + 1:]
        scan(site, ref, sha, f, git("show", f"{ref}:{f}", cwd=cwd))
for f in filter(None, git("grep", "--no-index", "-IlE", ANY, "--", "src", "index.html", cwd=P / "gregg").split("\n")):
    scan("gregg", "working-tree", "-", f, (P / "gregg" / f).read_text(errors="replace"))
Path(sys.argv[1]).write_text("".join("\t".join(r) + "\n" for r in out)); print(len(out))
