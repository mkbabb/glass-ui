"""edit-row01.py <capsule.css>: round 4's change to row 01 (the critic's B1).

The card's growing corner moves off the plate's `--dock-cap-rest` and onto
`--_dock-capsule-lead`, read only where the dock's own corner shows: the plate's outer
corners, its cut cap's leading arm, and the capsule plate's trailing corners. The cut
cap's trailing arm (the seam) reads the root's rest corner again, as the capsule's seam
does, so the two plates' seam corners match on a scrolled run.
"""
import sys

p = sys.argv[1]
s = open(p).read()


def sub(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, count, old[:80])
    s = s.replace(old, new)


sub(
    """    /* The dock's own corner, which both plates take on their outer corners, is the rest
       corner (`--dock-cap-rest`, run.css). On a card dock it is the corner that grows
       from the folded pill's to the card's with the scalar, as the root's does
       (shell.css), and the dock's own plate rests on it, so an overflowing run's cut
       cap, whose keyframes leave from the rest corner, leaves from the corner the card
       shows on each frame of the morph. Set on that plate alone: the folded face and the
       seam keep the root's rest corner. Every other capsule dock clears it, so a dock
       inside a card dock keeps its own corner. */
    .glass-dock[data-capsule] {
        --_dock-capsule-lead: initial;
    }
""",
    """    /* The dock's own corner, which both plates take on their outer corners: the rest
       corner (`--dock-cap-rest`, run.css), and on a card dock the corner that grows from
       the folded pill's to the card's with the scalar, as the root's does (shell.css).
       The dock's own plate's leading corners rest on it, and so does its cut cap's
       leading arm, so an overflowing run's cut leaves from the corner the card shows on
       each frame of the morph. The seams, the folded face and the run's clip keep the
       rest corner. Each capsule dock declares its own, so a dock inside a card dock
       keeps its own corner. */
    .glass-dock[data-capsule] {
        --_dock-capsule-lead: var(--dock-cap-rest);
    }
""",
)
sub(
    """    .glass-dock[data-capsule].shape-card > .dock-plate {
        --dock-cap-rest: var(--_dock-capsule-lead);
    }

""",
    "\n",
)
sub(
    """    .glass-dock[data-capsule]:not(.vertical) > .dock-plate {
        border-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m)) /
            var(--dock-cap-rest);
    }
    .glass-dock[data-capsule].vertical > .dock-plate {
        border-radius: var(--dock-cap-rest) /
            calc(var(--dock-cap-rest) / var(--_dock-capsule-m));
    }""",
    """    .glass-dock[data-capsule]:not(.vertical) > .dock-plate {
        border-radius: calc(var(--_dock-capsule-lead) / var(--_dock-capsule-m)) /
            var(--_dock-capsule-lead);
    }
    .glass-dock[data-capsule].vertical > .dock-plate {
        border-radius: var(--_dock-capsule-lead) /
            calc(var(--_dock-capsule-lead) / var(--_dock-capsule-m));
    }""",
)
sub("var(--_dock-capsule-lead, var(--dock-cap-rest))", "var(--_dock-capsule-lead)", 4)
sub(
    """    /* THE CUT CAP ON THE DOCK'S OWN PLATE. Its trailing arm is the seam: the same two
       keyframe sets as run.css, with the trailing radii taken by the neck and every
       radius counter-scaled by m, so an overflowing run's cut cap neither fights the
       neck nor steps at the settle. Only the names change; the timeline, the ranges and
       the directions are run.css's, and so is every condition that takes them off. */""",
    """    /* THE CUT CAP ON THE DOCK'S OWN PLATE. Its trailing arm is the seam: the same two
       keyframe sets as run.css, with the leading arm leaving from the dock's own corner,
       the trailing radii taken by the neck and every radius counter-scaled by m, so an
       overflowing run's cut cap neither fights the neck nor steps at the settle. Only
       the names change; the timeline, the ranges and the directions are run.css's, and
       so is every condition that takes them off. */""",
)
sub(
    """/* The cut cap's keyframes for the dock's own plate beside a capsule (run.css has the
   grammar): the leading arm as run.css's, the trailing arm taken by the neck, every
   radius counter-scaled by m on the morph axis. m and the neck are 1 at rest, so a
   resting dock's cap is run.css's own. */""",
    """/* The cut cap's keyframes for the dock's own plate beside a capsule (run.css has the
   grammar): the leading arm from the dock's own corner, the trailing arm taken by the
   neck, every radius counter-scaled by m on the morph axis. m and the neck are 1 at
   rest, so a resting dock's cap is run.css's own on any shape but the card. */""",
)
# The leading arm's `from` in both axes: the dock's own corner.
sub(
    """@keyframes gl-dock-capsule-cap-inline-start {
    from {
        border-start-start-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m))
            var(--dock-cap-rest);
        border-end-start-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m))
            var(--dock-cap-rest);
    }""",
    """@keyframes gl-dock-capsule-cap-inline-start {
    from {
        border-start-start-radius: calc(var(--_dock-capsule-lead) / var(--_dock-capsule-m))
            var(--_dock-capsule-lead);
        border-end-start-radius: calc(var(--_dock-capsule-lead) / var(--_dock-capsule-m))
            var(--_dock-capsule-lead);
    }""",
)
sub(
    """@keyframes gl-dock-capsule-cap-block-start {
    from {
        border-start-start-radius: var(--dock-cap-rest)
            calc(var(--dock-cap-rest) / var(--_dock-capsule-m));
        border-start-end-radius: var(--dock-cap-rest)
            calc(var(--dock-cap-rest) / var(--_dock-capsule-m));
    }""",
    """@keyframes gl-dock-capsule-cap-block-start {
    from {
        border-start-start-radius: var(--_dock-capsule-lead)
            calc(var(--_dock-capsule-lead) / var(--_dock-capsule-m));
        border-start-end-radius: var(--_dock-capsule-lead)
            calc(var(--_dock-capsule-lead) / var(--_dock-capsule-m));
    }""",
)

# The capsule plate's comment, rewrapped at the file's width.
OLD_CP = """       geometry only. It is the trailing K of the root, its trailing corners the dock's
       own corner and its seam corners and seam edge the neck's. It takes no cut cap: it holds
       no run. Folded and still it is not painted (its box kept); from the first frame of
       a morph it is. A copy the reduced-motion fade makes of it keeps the paint it shows. */"""
NEW_CP = """       geometry only. It is the trailing K of the root, its trailing corners the dock's
       own corner, its seam corners and seam edge the neck's. It takes no cut cap: it
       holds no run. Folded and still it is not painted (its box kept); from the first
       frame of a morph it is. A copy the reduced-motion fade makes of it keeps the paint
       it shows. */"""
assert s.count(OLD_CP) == 1, "capsule plate comment"
s = s.replace(OLD_CP, NEW_CP)
open(p, "w").write(s)
print("row 01 edited")
