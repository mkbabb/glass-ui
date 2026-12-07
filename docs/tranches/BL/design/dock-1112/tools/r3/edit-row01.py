# edit-row01.py <capsule.css>: round 3's B2 on row 01. The card's cut-cap rest now grows
# with the scalar in run.css, so the capsule's own lead property and its card arm go, and
# both plates read --dock-cap-rest.
import sys

p = sys.argv[1]
s = open(p).read()
old_block = """    /* The dock's own corner, which both plates take on their outer corners: the rest
       corner, or on a card dock the corner that grows from the folded pill's to the
       card's with the scalar, as the root's does (shell.css). */
    .glass-dock[data-capsule] {
        --_dock-capsule-lead: var(--dock-cap-rest);
    }
    .glass-dock[data-capsule].shape-card {
        --_dock-capsule-lead: calc(
            var(--radius-pill) + (var(--dock-card-radius) - var(--radius-pill)) *
                var(--dock-expand-t, 1)
        );
    }

"""
assert s.count(old_block) == 1
s = s.replace(old_block, "")
old1 = """    /* Its outer corners are the dock's own corner in every posture, counter-scaled by m
       mid-morph (m is 1 at rest), never the root's corner inherited (dock.css). A host's"""
new1 = """    /* Its outer corners are the dock's own corner in every posture (`--dock-cap-rest`,
       run.css, which on a card grows with the scalar as the card's corner does),
       counter-scaled by m mid-morph (m is 1 at rest), never the root's corner inherited
       (dock.css). A host's"""
assert s.count(old1) == 1
s = s.replace(old1, new1)
n = s.count("var(--_dock-capsule-lead)")
s = s.replace("var(--_dock-capsule-lead)", "var(--dock-cap-rest)")
assert "--_dock-capsule-lead" not in s
open(p, "w").write(s)
print("replaced", n)
