#!/usr/bin/env python3
"""docs.py <map before> <out>: rows/docs.patch, the affordance map's Card row, over the branch's docs/ (after restraint-1200's docs.patch)"""
import difflib, sys
s = open(sys.argv[1]).read(); L = s.splitlines(True); i = next(n for n, l in enumerate(L) if l.startswith("| **Card** (`selected`"))
M = L[:]; M[i] = "| **Card** | card | — | — | — | — | — | `Card.vue`·`card/styles.css`. A content group with no state and no press of its own: a set where one is chosen is a ToggleGroup of tiles, and a control inside a Card brings its own answer |\n"
f = "docs/design/affordance-map.md"; open(sys.argv[2], "w").write(f"diff --git a/{f} b/{f}\n" + "".join(difflib.unified_diff(L, M, "a/" + f, "b/" + f)))
