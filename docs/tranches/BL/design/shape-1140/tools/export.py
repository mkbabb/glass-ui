#!/usr/bin/env python3
"""export.py [--write] [--branch B]: one patch a row from the tree's stack..B commits (B is
cure3 from round 3), in order onto the files rows/NN-*.patch (the names stay), each headed
by its subject and short stat, and cure.patch as `git diff stack B`. Without --write it only reports which files would
change. Rows 9 to 12 take the round-2 subjects below, which their commit messages predate."""
import subprocess, sys
from pathlib import Path
L = Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140")
T = L / "trees/t"
def git(*a):
    return subprocess.run(["git", "-C", str(T), *a], capture_output=True, text=True, check=True).stdout
B = sys.argv[sys.argv.index("--branch") + 1] if "--branch" in sys.argv else "cure3"
commits = git("rev-list", "--reverse", f"stack..{B}").split()
rows = sorted((L / "rows").glob("*.patch"))
assert len(commits) == len(rows), (len(commits), len(rows))
SUBJECT = {
    9: "R-21: data-glass=opaque on :root, the site's reduced-transparency path, with twins of the five per-surface brackets; the deep rung and the veil read it at their own element",
    10: "R-26: one outer shadow layer a surface; the tiers, the card's cast (the rim and --card-cast-rung, which reads --shadow-card), the Select listbox; .glass-card holds its shadow on focus",
    11: "R-25 and G-4: the seated context (data-seats; the Popover and the GlassDock seat their controls); a seat carries the perimeter rung at 0.55, and a seated field or Select trigger is one edge in it",
    12: "G-5: --border and --input documented as hairlines, never a control's only boundary; the perimeter ink holds 3:1 on the page, and a seat carries it at 0.55",
}
write = "--write" in sys.argv
for i, (c, f) in enumerate(zip(commits, rows), 1):
    subj = SUBJECT.get(i, git("log", "-1", "--format=%s", c).rstrip("\n"))
    stat = git("show", "--format=", "--shortstat", c).strip("\n")
    diff = git("show", "--format=", "--patch", c).lstrip("\n")
    text = f"{subj}\n\n{stat}\n\n{diff}"
    same = f.read_text() == text
    print(f"{f.name}: {'same' if same else 'changes'} ({c[:7]})")
    if write and not same:
        f.write_text(text)
full = git("diff", "stack", B)
same = (L / "cure.patch").read_text() == full
print(f"cure.patch: {'same' if same else 'changes'}")
if write and not same:
    (L / "cure.patch").write_text(full)
