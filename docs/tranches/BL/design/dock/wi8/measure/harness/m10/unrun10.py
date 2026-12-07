# unrun10.py <cover.json> <out.txt>: MEASURE-10 part H10 (RU-130, RU-181). Each never-reached range cover10 found, read
# against its source: `git blame` on the tip (a5a4fe546) names the commit that wrote each line, and the commit's first
# release tag (v*) says whether a published release carries it ("this branch" when none does). Per file and range: the
# lines, their commits with subject and first tag, and the code itself, so each range can be read for its asker.
import json, subprocess, sys
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"
TIP = "a5a4fe546"
git = lambda *a: subprocess.run(["git", "-C", W, *a], capture_output=True, text=True).stdout
cover = json.load(open(sys.argv[1]))
tags = {}
def first_tag(c):
    if c not in tags:
        t = [x for x in git("tag", "--contains", c, "--sort=version:refname").split() if x.startswith("v") and "-" not in x]
        tags[c] = t[0] if t else "this branch"
    return tags[c]
out = []
for f, r in sorted(cover["files"].items()):
    if not r["never"]: continue
    src = git("show", f"{TIP}:{f}").split("\n")
    out.append(f"## {f}: {r['never']} never reached of {r['mapped']} mapped ({r['code']} code; {r.get('neverBase', '?')} on cover9's drive alone)")
    for rg in r["neverRanges"]:
        a, b = (rg.split("-") + [rg])[:2]
        a, b = int(a), int(b)
        bl = git("blame", "--porcelain", "-L", f"{a},{b}", TIP, "--", f)
        commits, subj = [], {}
        cur = None
        for line in bl.split("\n"):
            p = line.split(" ")
            if len(p[0]) == 40 and len(p) >= 3 and p[1].isdigit():
                cur = p[0][:9]
                if cur not in commits: commits.append(cur)
            elif line.startswith("summary ") and cur: subj.setdefault(cur, line[8:90])
        out.append(f"- {rg}: " + "; ".join(f"{c} ({first_tag(c)}) {subj.get(c, '')}" for c in commits))
        for n in range(a, b + 1): out.append(f"      {n}: {src[n-1].strip()[:140]}")
open(sys.argv[2], "w").write("\n".join(out) + "\n")
print(f"wrote {sys.argv[2]}: {sum(1 for l in out if l.startswith('- '))} ranges")
