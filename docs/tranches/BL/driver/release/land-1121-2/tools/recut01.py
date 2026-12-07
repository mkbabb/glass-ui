#!/usr/bin/env python3
"""recut01.py <capsule.css>: dock-1112's row 01 (the dock's own corner on both plates)
re-cut over the capsule fission, after a cherry-pick left three conflicts in capsule.css.
- the dock's own plate: the fission's comment ("no plate"), then row 01's outer-corner
  shorthand, under the fission's five-class seam rule;
- the capsule's plate: the fission's comment and its g counter-scale, with the trailing
  corners on the dock's own corner (`--_dock-capsule-lead`), divided by g on the morph axis;
- the bud's floor: `--_dock-capsule-lead`, the corner the folded dock shows at T 0, in
  place of the rest corner (24 px on a card, where the folded card shows 16 px)."""
import re, sys

p = sys.argv[1]
s = open(p).read()
blocks = list(re.finditer(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n", s, re.S))
assert len(blocks) == 4, len(blocks)
out, at = [], 0
for i, m in enumerate(blocks):
    head, row = m.group(1), m.group(2)
    if i == 0:
        # the fission's sentence, then row 01's shorthand block (from its comment on)
        keep = head + row[row.index("    /* Its outer corners"):]
    elif i == 1:
        keep = head.replace(
            "its trailing corners the rest\n       corner and its seam corners",
            "its trailing corners the dock's\n       own corner and its seam corners",
        )
        assert keep != head
    else:
        keep = head  # the fission's g-scaled radii; the trailing corners change below
    out.append(s[at:m.start()] + keep)
    at = m.end()
s = "".join(out) + s[at:]
assert "<<<<<<<" not in s and ">>>>>>>" not in s

# Under the fission the folded face is the dock's own plate, which takes the dock's own
# corner by the shorthand, so row 01's comment names the seams and the run's clip alone.
f_old = ("       each frame of the morph. The seams, the folded face and the run's clip keep the\n"
         "       rest corner. Each capsule dock declares its own, so a dock inside a card dock\n"
         "       keeps its own corner. */\n")
f_new = ("       each frame of the morph. The seams and the run's clip keep the rest corner. Each\n"
         "       capsule dock declares its own, so a dock inside a card dock keeps its own\n"
         "       corner. */\n")
assert s.count(f_old) == 1
s = s.replace(f_old, f_new)

# The capsule plate's trailing corners: the dock's own corner, divided by g.
h_old = ("        border-start-end-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-g))\n"
         "            var(--dock-cap-rest);\n"
         "        border-end-end-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-g))\n"
         "            var(--dock-cap-rest);\n")
h_new = ("        border-start-end-radius: calc(var(--_dock-capsule-lead) / var(--_dock-capsule-g))\n"
         "            var(--_dock-capsule-lead);\n"
         "        border-end-end-radius: calc(var(--_dock-capsule-lead) / var(--_dock-capsule-g))\n"
         "            var(--_dock-capsule-lead);\n")
v_old = ("        border-end-start-radius: var(--dock-cap-rest)\n"
         "            calc(var(--dock-cap-rest) / var(--_dock-capsule-g));\n"
         "        border-end-end-radius: var(--dock-cap-rest)\n"
         "            calc(var(--dock-cap-rest) / var(--_dock-capsule-g));\n")
v_new = ("        border-end-start-radius: var(--_dock-capsule-lead)\n"
         "            calc(var(--_dock-capsule-lead) / var(--_dock-capsule-g));\n"
         "        border-end-end-radius: var(--_dock-capsule-lead)\n"
         "            calc(var(--_dock-capsule-lead) / var(--_dock-capsule-g));\n")
for old, new in ((h_old, h_new), (v_old, v_new)):
    assert s.count(old) == 1, old[:50]
    s = s.replace(old, new)

# The bud's floor.
b_old = ("        /* The bud, b: the capsule's painted length on the morph axis, from the rest\n"
         "           corner (never more than K) to K. */\n"
         "        --_dock-capsule-bud: calc(\n"
         "            min(var(--dock-cap-rest), var(--_dock-capsule-k)) +\n"
         "                (var(--_dock-capsule-k) - min(var(--dock-cap-rest), var(--_dock-capsule-k))) *\n"
         "                clamp(0, var(--dock-expand-t, 1), 1)\n"
         "        );\n")
b_new = ("        /* The bud, b: the capsule's painted length on the morph axis, from the dock's\n"
         "           own corner (`--_dock-capsule-lead`, the corner the folded dock shows at T 0,\n"
         "           never more than K) to K. */\n"
         "        --_dock-capsule-bud: calc(\n"
         "            min(var(--_dock-capsule-lead), var(--_dock-capsule-k)) +\n"
         "                (var(--_dock-capsule-k) - min(var(--_dock-capsule-lead), var(--_dock-capsule-k))) *\n"
         "                clamp(0, var(--dock-expand-t, 1), 1)\n"
         "        );\n")
assert s.count(b_old) == 1
s = s.replace(b_old, b_new)

# The header's law names the corner the bud starts from.
l_old = (" * - the bud: the capsule's plate is the trailing b of the pair, b = r + (K - r) T, with r\n"
         " *   the rest corner, so as a morph leaves")
l_new = (" * - the bud: the capsule's plate is the trailing b of the pair, b = r + (K - r) T, with r\n"
         " *   the dock's own corner (a card's grows with T), so as a morph leaves")
w_old = (" *   the dock's own corner (a card's grows with T), so as a morph leaves the folded posture the folded plate's trailing\n"
         " *   cap is the capsule's and the rest is the dock's, and as a fold ends the two are the\n"
         " *   folded plate again;\n")
w_new = (" *   the dock's own corner (a card's grows with T), so as a morph leaves the folded\n"
         " *   posture the folded plate's trailing cap is the capsule's and the rest is the dock's,\n"
         " *   and as a fold ends the two are the folded plate again;\n")
assert s.count(l_old) == 1
s = s.replace(l_old, l_new)
assert s.count(w_old) == 1
s = s.replace(w_old, w_new)
c_old = ("       own corner and its seam corners and seam edge the neck's, each counter-scaled by g on\n"
         "       the morph axis (g is 1 at rest). It takes no cut cap: it holds no run. Folded and\n"
         "       still it is not painted; from the first frame of a morph it is. A copy the\n"
         "       reduced-motion fade makes of it keeps the paint it shows. */\n")
c_new = ("       own corner and its seam corners and seam edge the neck's, each counter-scaled by g\n"
         "       on the morph axis (g is 1 at rest). It takes no cut cap: it holds no run. Folded\n"
         "       and still it is not painted; from the first frame of a morph it is. A copy the\n"
         "       reduced-motion fade makes of it keeps the paint it shows. */\n")
assert s.count(c_old) == 1
s = s.replace(c_old, c_new)
open(p, "w").write(s)
