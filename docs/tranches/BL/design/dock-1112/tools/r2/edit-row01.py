# edit-row01.py <capsule.css>: round 2's row 01. The dock's own plate takes the dock's own
# corner on its outer corners in every posture (counter-scaled by m mid-morph), for every
# shape; the capsule's plate takes the same corner on its trailing corners.
import sys
p = sys.argv[1]
s = open(p).read()

old_rest = s[s.index("    /* Open and still, its leading corners are the rest corner too"):s.index("    /* Mid-morph its own scale about its leading edge")]
s = s.replace(old_rest, "")

old_pill = s[s.index("    .glass-dock[data-capsule].shape-pill[data-morphing]:not(.vertical) > .dock-plate {"):s.index("    /* THE CUT CAP ON THE DOCK'S OWN PLATE.")]
s = s.replace(old_pill, "")

anchor = "        --_dock-capsule-corner: var(--dock-cap-rest);\n    }\n"
assert anchor in s
s = s.replace(anchor, anchor + """
    /* The dock's own corner, which both plates take on their outer corners: the rest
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
""", 1)

head = """       and the capsule has no plate of its own, so no seam shows. */
"""
assert head in s
s = s.replace(head, head + """    /* Its outer corners are the dock's own corner in every posture, counter-scaled by m
       mid-morph (m is 1 at rest), never the root's corner inherited (dock.css). A host's
       `border-radius` on `.glass-dock` stays on the root: on a plate split from the
       capsule it would sit beside the seam's corner, the engine would scale every corner
       of the plate down until each end fits, and the seam would paint square. */
    .glass-dock[data-capsule]:not(.vertical) > .dock-plate {
        border-radius: calc(var(--_dock-capsule-lead) / var(--_dock-capsule-m)) /
            var(--_dock-capsule-lead);
    }
    .glass-dock[data-capsule].vertical > .dock-plate {
        border-radius: var(--_dock-capsule-lead) /
            calc(var(--_dock-capsule-lead) / var(--_dock-capsule-m));
    }
""", 1)

# The capsule's plate: its trailing corners are the dock's own corner too.
for a, b in [
    ("        border-start-end-radius: var(--dock-cap-rest);\n        border-end-end-radius: var(--dock-cap-rest);\n        border-inline-start-color",
     "        border-start-end-radius: var(--_dock-capsule-lead);\n        border-end-end-radius: var(--_dock-capsule-lead);\n        border-inline-start-color"),
    ("        border-end-start-radius: var(--dock-cap-rest);\n        border-end-end-radius: var(--dock-cap-rest);\n        border-block-start-color",
     "        border-end-start-radius: var(--_dock-capsule-lead);\n        border-end-end-radius: var(--_dock-capsule-lead);\n        border-block-start-color"),
]:
    assert a in s, a[:60]
    s = s.replace(a, b)
s = s.replace("trailing K of the root, its trailing corners the rest\n       corner and", "trailing K of the root, its trailing corners the dock's\n       own corner and")
open(p, "w").write(s)
