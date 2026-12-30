#!/usr/bin/env python3
"""cut.py: cure.patch and rows/ from trees/t over the base; cure-on-ahead.patch and rows/on-ahead/ from trees/a over the lanes ahead.
Checks that the rows in number order make the same tree as the whole patch, and that every changed file is in one row."""
import re, subprocess, sys
from pathlib import Path
L = Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200")
ROWS = [("1-and-5-card", r"components/card/(?!card-removed)|display/card|paper\.css|engage-(marks|ladder)|primitive-display|release-11-1-1"),
        ("2-chip", r"components/chip|forms/chip|card-removed"),
        ("3-strips", r"/tabs/|navigation/tabs|tabs-seam|segmented|settings|shadow-root\.fixture|tests-visual/"),
        ("4-perimeter", r"toggle-group|control-surfaces|accessibility\.css|a11y-overrides|^README\.md|material-bound"),
        ("6-docs", r"^(CHANGELOG|MIGRATION|DESIGN)\.md")]
def g(t, *a, inp=None, env=None): return subprocess.run(["git", "-C", str(t), *a], capture_output=True, text=True, input=inp, check=True, env=env).stdout
import os
def cut(t, base, whole, rows):
    assert not g(t, "status", "--porcelain")
    files = g(t, "diff", "--name-only", base, "HEAD").split(); d = lambda fs: g(t, "diff", "--binary", "--full-index", base, "HEAD", "--", *fs)
    whole.write_text(d(files)); rows.mkdir(parents=True, exist_ok=True); left = list(files); idx = str(L / "trees/x/idx"); env = {**os.environ, "GIT_INDEX_FILE": idx}
    g(t, "read-tree", base, env=env)
    for name, pat in ROWS:
        mine = [f for f in left if re.search(pat, f)]; left = [f for f in left if f not in mine]; p = rows / f"{name}.patch"; p.write_text(d(mine))
        g(t, "apply", "--cached", str(p), env=env); print(name, len(mine), "files")
    assert not left, left
    assert g(t, "write-tree", env=env).strip() == g(t, "rev-parse", "HEAD^{tree}").strip(); print(whole.name, len(files), "files; the rows make the same tree")
T, A = L / "trees/t", L / "trees/a"
cut(T, g(T, "rev-list", "--max-parents=0", "HEAD").strip(), L / "cure.patch", L / "rows"); cut(A, "ahead", L / "cure-on-ahead.patch", L / "rows/on-ahead")
