#!/usr/bin/env python3
"""shared.py <under.patch> <over.patch>: the over patch's hunks that meet the under patch's changes.

Line numbers are the tree with the under patch applied: the under patch's new side, the over
patch's old side. A hunk of the over patch MEETS the under patch where a line it removes is one
the under patch added, or where it inserts between two lines of which one the under patch added.
NEAR is within 3 lines of an added line. Hunks are numbered per file and across the patch.
"""
import re
import sys

HUNK = re.compile(r"^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)")


def parse(path):
    files, name, hunk = {}, None, None
    for line in open(path, encoding="utf-8"):
        if line.startswith("diff --git "):
            name = line.split(" b/", 1)[1].strip()
            files.setdefault(name, [])
            hunk = None
            continue
        m = HUNK.match(line)
        if m and name:
            hunk = {"old": int(m[1]), "new": int(m[3]), "head": m[5].strip(), "lines": []}
            files[name].append(hunk)
            continue
        if hunk is not None and line[:1] in " +-":
            hunk["lines"].append(line[:1])
    return files


def added(hunks):
    out = set()
    for h in hunks:
        n = h["new"]
        for kind in h["lines"]:
            if kind == "+":
                out.add(n)
            if kind in " +":
                n += 1
    return out


def touched(h):
    """Old-side lines the hunk removes, and the old-side lines either side of each insertion."""
    removed, edges, o = set(), set(), h["old"]
    for kind in h["lines"]:
        if kind == "-":
            removed.add(o)
            o += 1
        elif kind == "+":
            edges.update({o - 1, o})
        else:
            o += 1
    return removed, edges


under, over = parse(sys.argv[1]), parse(sys.argv[2])
index = 0
for name, hunks in over.items():
    plus = added(under.get(name, []))
    for i, h in enumerate(hunks, 1):
        index += 1
        if not plus:
            continue
        removed, edges = touched(h)
        lines = removed | edges
        meets = bool(removed & plus) or bool(edges & plus)
        near = any(abs(a - b) <= 3 for a in lines for b in plus) if not meets else True
        if meets or near:
            lo, hi = min(lines), max(lines)
            print(f"{name}\thunk {i} (patch {index})\t{lo}-{hi}\t{'meets' if meets else 'near'}\t{h['head'][:70]}")
print(f"hunks: {index}")
