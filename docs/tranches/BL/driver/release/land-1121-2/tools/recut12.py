#!/usr/bin/env python3
"""recut12.py <capsule.css>: dock-1112's row 12 (the capsule dock's plate runs run.css's
cut-cap keyframes) re-cut over the capsule fission and the re-cut row 01. Two conflicts,
both in the run's clip:
- the shared rule keeps the fission's comment (the bud term's sentence) under row 12's
  selector, which no longer names the axis, so one declaration of the clip serves both;
  its body is the fission's, `+ var(--_dock-capsule-bud)` with it;
- the vertical rule drops its own declaration of the clip (row 12)."""
import re, sys

p = sys.argv[1]
s = open(p).read()
blocks = list(re.finditer(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n", s, re.S))
assert len(blocks) == 2, len(blocks)
m0, m1 = blocks
head0, row0 = m0.group(1), m0.group(2)
sel_head = "    .glass-dock[data-capsule][data-morphing]:not(.vertical):not(:has(.is-press-keepalive))\n"
sel_row = "    .glass-dock[data-capsule][data-morphing]:not(:has(.is-press-keepalive))\n"
assert head0.endswith(sel_head) and row0.endswith(sel_row)
keep0 = head0[: -len(sel_head)] + sel_row
assert "--_dock-capsule-run-clip" in m1.group(1) and m1.group(2) == ""
s = s[: m0.start()] + keep0 + s[m0.end(): m1.start()] + s[m1.end():]
assert "<<<<<<<" not in s and ">>>>>>>" not in s
assert s.count("--_dock-capsule-run-clip: max(") == 1
assert s.count("var(--_dock-capsule-bud) +\n                    var(--_dock-capsule-gap) * var(--_dock-capsule-part)") == 1
assert "@keyframes gl-dock-capsule-cap" not in s and "gl-dock-capsule-cap-" not in s
open(p, "w").write(s)
