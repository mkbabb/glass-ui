# growth10.py <out.txt>: MEASURE-10 part H10 (RU-130, RU-169). Every file the code-line bound counts (s8/codelines.mjs's
# set and rule: .ts, .vue and .css under src/components/dock, tests aside; a line is code unless blank or it opens or
# continues a comment) on the tip (a5a4fe546), each code line given the commit `git blame` names for it. Lines whose
# commit v11.1.0 contains are the published release's; the rest are grouped per commit with its subject and its first
# release tag ("this branch" when none). Per file: code at v11.1.0, code now, and the branch's groups, largest first.
import os, re, subprocess, sys
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"
TIP, BASE, D = "a5a4fe546", "v11.1.0", "src/components/dock"
TIP = os.environ.get("GROWTH_TIP", TIP)  # MEASURE-10 part M reads the final tip (fd6dc77cc)
git = lambda *a: subprocess.run(["git", "-C", W, *a], capture_output=True, text=True).stdout

def kinds(src):
    lines = src.split("\n")
    if lines and lines[-1] == "": lines.pop()
    blk = html = False; out = []
    for line in lines:
        t = line.strip()
        k = "comment" if (blk or html) else "blank" if t == "" else "comment" if t.startswith(("//", "/*", "<!--")) else "code"
        i = 0
        while i < len(line):
            if blk:
                j = line.find("*/", i)
                if j < 0: break
                blk = False; i = j + 2; continue
            if html:
                j = line.find("-->", i)
                if j < 0: break
                html = False; i = j + 3; continue
            c = sorted([(x, w) for x, w in ((line.find("/*", i), "a"), (line.find("<!--", i), "h"), (line.find("//", i), "s")) if x >= 0])
            if not c: break
            x, w = c[0]
            if w == "s":
                if x > 0 and line[x - 1] == ":": i = x + 2; continue
                break
            if w == "a": blk = True; i = x + 2
            else: html = True; i = x + 4
        out.append(k)
    return out

def files(ref):
    return [f for f in git("ls-tree", "-r", "--name-only", ref, "--", D).split("\n")
            if re.search(r"\.(ts|vue|css)$", f) and not re.search(r"\.test\.ts$|/__tests__/", f)]

in_base, tags, subj = {}, {}, {}
def published(c):
    if c not in in_base:
        in_base[c] = subprocess.run(["git", "-C", W, "merge-base", "--is-ancestor", c, BASE]).returncode == 0
    return in_base[c]
def first_tag(c):
    if c not in tags:
        t = [x for x in git("tag", "--contains", c, "--sort=version:refname").split() if x.startswith("v") and "-" not in x]
        tags[c] = t[0] if t else "this branch"
    return tags[c]

base_code = {f: kinds(git("show", f"{BASE}:{f}")).count("code") for f in files(BASE)}
rows, tot = [], {"now": 0, "base": 0, "pub": 0, "branch": 0}
for f in files(TIP):
    k = kinds(git("show", f"{TIP}:{f}"))
    owner, cur = [], None
    for line in git("blame", "--porcelain", TIP, "--", f).split("\n"):
        p = line.split(" ")
        if len(p[0]) == 40 and len(p) >= 3 and p[1].isdigit():
            cur = p[0][:9]; owner.append(cur)
        elif line.startswith("summary ") and cur: subj.setdefault(cur, line[8:100])
    groups = {}
    for kind, c in zip(k, owner):
        if kind != "code": continue
        key = "pub" if published(c) else c
        groups.setdefault(key, []).append(1)
    pub = len(groups.pop("pub", []))
    br = sorted(((len(v), c) for c, v in groups.items()), reverse=True)
    now = k.count("code"); b = base_code.get(f, 0)
    tot["now"] += now; tot["base"] += b; tot["pub"] += pub; tot["branch"] += sum(n for n, _ in br)
    rows.append((now - b, f, now, b, pub, br))
for f in set(base_code) - set(files(TIP)):
    tot["base"] += base_code[f]; rows.append((-base_code[f], f, 0, base_code[f], 0, []))
out = [f"{TIP} against {BASE}: code {tot['now']} (v11.1.0 {tot['base']}); of the tip's code, {tot['pub']} lines are v11.1.0's own commits and {tot['branch']} the branch's",
       "per file: change, code now, code at v11.1.0, lines from v11.1.0's commits, then the branch's commits (lines, commit, first tag, subject)"]
for d, f, now, b, pub, br in sorted(rows, key=lambda r: -r[0]):
    out.append(f"## {f[len(D)+1:]}: {d:+d} ({now} now, {b} at v11.1.0; {pub} from v11.1.0's commits, {now - pub} the branch's)")
    for n, c in br: out.append(f"  {n:4d}  {c} ({first_tag(c)}) {subj.get(c, '')}")
open(sys.argv[1], "w").write("\n".join(out) + "\n")
print(out[0])
