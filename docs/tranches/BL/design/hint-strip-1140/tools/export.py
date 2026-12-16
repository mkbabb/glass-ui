#!/usr/bin/env python3
"""export.py: one patch a row from the tree's stack..cure commits, in order, onto
rows/NN-<row>.patch, each headed by its subject and short stat, and cure.patch as
`git diff stack cure`."""
import re, subprocess
from pathlib import Path
L = Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140")
T = L / "trees/t"
def git(*a):
    return subprocess.run(["git", "-C", str(T), *a], capture_output=True, text=True, check=True).stdout
(L / "rows").mkdir(exist_ok=True)
for old in (L / "rows").glob("*.patch"):
    old.unlink()
for i, c in enumerate(git("rev-list", "--reverse", "stack..cure").split(), 1):
    subj = git("log", "-1", "--format=%s", c).rstrip("\n")
    row = re.match(r"(R-\d+)", subj).group(1).lower()
    stat = git("show", "--format=", "--shortstat", c).strip("\n")
    diff = git("show", "--format=", "--patch", c).lstrip("\n")
    f = L / "rows" / f"{i:02d}-{row}.patch"
    f.write_text(f"{subj}\n\n{stat}\n\n{diff}")
    print(f"{f.name} {c[:7]} {stat}")
full = git("diff", "stack", "cure")
(L / "cure.patch").write_text(full)
print(f"cure.patch {len(full.encode())} bytes")
