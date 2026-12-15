# cures12.py: MEASURE-12 part H.4 (RU-320). The dock cures of 11.0.2 and 11.1.0, `git log --no-merges v11.0.1..v11.1.0 --
# src/components/dock` (31 commits), each with the tests it added or changed (the titles in its own diff, `test(` and
# `it(` lines added), and whether each title stands on the current tree (HEAD's file, read by `git show`): a title
# present is the cure's test by title; a file the tree no longer has is printed as gone. The disposition column (a
# harness cell, a REMOVES row or ruling, or none) is the record's, written by hand from this table. Out: stdout.
import re, subprocess, sys
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"
g = lambda *a: subprocess.run(["git", "-C", W, *a], capture_output=True, text=True).stdout
commits = g("log", "--no-merges", "--format=%h %s", "v11.0.1..v11.1.0", "--", "src/components/dock").strip().split("\n")
print(f"{len(commits)} commits")
for line in commits:
    h, subj = line.split(" ", 1)
    tag = "11.0.2" if subprocess.run(["git", "-C", W, "merge-base", "--is-ancestor", h, "v11.0.2"]).returncode == 0 else "11.1.0"
    files = [f for f in g("show", "--format=", "--name-only", h).split() if re.match(r"tests?(-visual)?/", f)]
    out = []
    for f in files:
        diff = g("show", "--format=", h, "--", f)
        titles = []
        for m in re.finditer(r"^\+\s*(?:test|it)(?:\.skip|\.only)?\(\s*[`\"']([^`\"']+)[`\"']", diff, re.M):
            titles.append(m.group(1))
        head = g("show", f"HEAD:{f}")
        if not head:
            out.append(f"{f}: GONE on HEAD ({len(titles)} titles added)"); continue
        tip11 = g("show", f"v11.3.0:{f}")
        for t in titles:
            key = re.sub(r"\$\{[^}]*\}", "", t)[:60].strip()
            out.append(f"{f}: '{t[:90]}' {'HEAD' if key and key in head else 'NOT ON HEAD'}{'' if not tip11 else (' v11.3.0' if key in tip11 else ' not-v11.3.0')}")
        if not titles: out.append(f"{f}: changed, no title added")
    print(f"\n{h} [{tag}] {subj[:150]}")
    for o in out or ["(no test file)"]: print("   " + o)
