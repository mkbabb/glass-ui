"""sites.py <repo> <ref> [<pathspec>...]: every line at <ref> that plays a glass spring curve
(`var(--spring-<row>)` or `--transition-liquid-spatial`) beside a duration that is not its own
row's `-duration`, `-settle` or `--transition-liquid-spatial-duration`, and every bare curve
with no duration in its segment (a split `*-timing-function`, read by hand). Read with
`git grep` at the ref, so no working tree is read."""
import re, subprocess, sys

repo, ref = sys.argv[1], sys.argv[2]
spec = sys.argv[3:] or ["--", ".", ":!**/node_modules/**", ":!**/dist/**", ":!**/*.min.*", ":!**/package-lock.json"]
if spec[0] != "--":
    spec = ["--"] + spec
ROWS = "press|present|dock|panel|bloom|world"
pat = r"var\(--spring-(%s)\)|var\(--transition-liquid-spatial\)" % ROWS
out = subprocess.run(["git", "-C", repo, "grep", "-n", "-E", pat, ref] + spec, capture_output=True, text=True).stdout
for line in out.splitlines():
    try:
        _, path, num, body = line.split(":", 3)
    except ValueError:
        continue
    if re.match(r"\s*(//|\*|/\*)", body):
        continue
    for seg in re.split(r"[,;{}]", body):
        m = re.search(r"var\(--spring-(%s)\)" % ROWS, seg)
        row = m.group(1) if m else ("press" if "--transition-liquid-spatial)" in seg else None)
        if not row:
            continue
        durs = re.findall(r"var\(--[a-z0-9-]*(?:duration|settle|clock|dur|show|time)[a-z0-9-]*\)|\b\d*\.?\d+m?s\b|calc\(", seg)
        ok = durs and all(re.search(r"--spring-%s-(duration|settle)\b|--transition-liquid-spatial-duration" % row, d) for d in durs)
        if ok:
            continue
        print(f"{path}:{num}: [{row}] {seg.strip()[:140]}  || {durs or '(no duration in segment)'}")
