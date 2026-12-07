"""edit-row12.py <capsule.css> <run.css> <g-dock-lattice.test.ts>: row 12 rebuilt over
round 4's row 01. Run on row 12's round-3 files (their post-row-12 state over round 3's
row 01); it carries row 01's round-4 change into them, and gives run.css's leading arm a
third private factor, the plate's own corner (`--_dock-cap-lead`, unset on any other
plate), so the capsule plate's cut cap leaves from the card's growing corner on its
leading arm while its trailing arm (the seam) reads the root's rest corner.
"""
import sys

cap, run, test = sys.argv[1:4]


def sub(src, old, new, count=1):
    n = src.count(old)
    assert n == count, (n, count, old[:90])
    return src.replace(old, new)


s = open(cap).read()
s = sub(
    s,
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
s = sub(
    s,
    """    .glass-dock[data-capsule].shape-card > .dock-plate {
        --dock-cap-rest: var(--_dock-capsule-lead);
    }

""",
    "\n",
)
s = sub(
    s,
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
s = sub(s, "var(--_dock-capsule-lead, var(--dock-cap-rest))", "var(--_dock-capsule-lead)", 4)
s = sub(
    s,
    """    /* THE CUT CAP ON THE DOCK'S OWN PLATE is run.css's, with the seam on its trailing arm
       and m on the morph axis, so an overflowing run's cut cap neither fights the neck nor
       steps at the settle. Set on this plate alone, so a dock inside one keeps 1 for both. */
    .glass-dock[data-capsule] > .dock-plate {
        --_dock-cap-m: var(--_dock-capsule-m);""",
    """    /* THE CUT CAP ON THE DOCK'S OWN PLATE is run.css's, its leading arm leaving from the
       dock's own corner, the seam on its trailing arm and m on the morph axis, so an
       overflowing run's cut cap neither fights the neck nor steps at the settle. Set on
       this plate alone, so a dock inside one keeps its rest corner and 1 for both. */
    .glass-dock[data-capsule] > .dock-plate {
        --_dock-cap-lead: var(--_dock-capsule-lead);
        --_dock-cap-m: var(--_dock-capsule-m);""",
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
open(cap, "w").write(s)

r = open(run).read()
r = sub(
    r,
    """   a keyframe edit. A capsule dock's plate (capsule.css) sets two factors: its trailing
   end is the seam, so those radii take the seam's, and mid-morph every radius on the
   morph axis is counter-scaled by the plate's own scale. Both are 1 on any other plate. */""",
    """   a keyframe edit. A capsule dock's plate (capsule.css) sets three private values: its
   leading arm leaves from the dock's own corner (a card's grows with the morph), its
   trailing end is the seam, so those radii take the seam's, and mid-morph every radius
   on the morph axis is counter-scaled by the plate's own scale. On any other plate they
   are the rest corner, 1 and 1. */""",
)
r = sub(
    r,
    """        border-start-start-radius: calc(var(--dock-cap-rest) / var(--_dock-cap-m, 1))
            var(--dock-cap-rest);
        border-end-start-radius: calc(var(--dock-cap-rest) / var(--_dock-cap-m, 1))
            var(--dock-cap-rest);""",
    """        border-start-start-radius: calc(
                var(--_dock-cap-lead, var(--dock-cap-rest)) / var(--_dock-cap-m, 1)
            )
            var(--_dock-cap-lead, var(--dock-cap-rest));
        border-end-start-radius: calc(
                var(--_dock-cap-lead, var(--dock-cap-rest)) / var(--_dock-cap-m, 1)
            )
            var(--_dock-cap-lead, var(--dock-cap-rest));""",
)
r = sub(
    r,
    """        border-start-start-radius: var(--dock-cap-rest)
            calc(var(--dock-cap-rest) / var(--_dock-cap-m, 1));
        border-start-end-radius: var(--dock-cap-rest)
            calc(var(--dock-cap-rest) / var(--_dock-cap-m, 1));""",
    """        border-start-start-radius: var(--_dock-cap-lead, var(--dock-cap-rest))
            calc(var(--_dock-cap-lead, var(--dock-cap-rest)) / var(--_dock-cap-m, 1));
        border-start-end-radius: var(--_dock-cap-lead, var(--dock-cap-rest))
            calc(var(--_dock-cap-lead, var(--dock-cap-rest)) / var(--_dock-cap-m, 1));""",
)
open(run, "w").write(r)

t = open(test).read()
t = sub(
    t,
    """     * any plate wider than tall. A capsule dock's plate runs the same keyframes: each
     * arm may be divided by its morph-axis scale (`--_dock-cap-m`) and the trailing arm
     * multiplied by its seam (`--_dock-cap-seam`), both 1 on any other plate.
     */""",
    """     * any plate wider than tall. A capsule dock's plate runs the same keyframes: the
     * leading arm may leave from the plate's own corner (`--_dock-cap-lead`), each arm
     * may be divided by its morph-axis scale (`--_dock-cap-m`) and the trailing arm
     * multiplied by its seam (`--_dock-cap-seam`); on any other plate they are the rest
     * corner, 1 and 1.
     */""",
)
t = sub(
    t,
    """        const arm =
            /(?:var\\(--dock-cap-(?:rest|cut)\\)|calc\\(var\\(--dock-cap-(?:rest|cut)\\)(?: \\* var\\(--_dock-cap-seam, 1\\))?(?: \\/ var\\(--_dock-cap-m, 1\\))?\\))/
                .source;""",
    """        const corner = /(?:var\\(--dock-cap-(?:rest|cut)\\)|var\\(--_dock-cap-lead, var\\(--dock-cap-rest\\)\\))/
            .source;
        const arm = `(?:${corner}|calc\\\\( ?${corner}(?: \\\\* var\\\\(--_dock-cap-seam, 1\\\\))?(?: \\\\/ var\\\\(--_dock-cap-m, 1\\\\))? ?\\\\))`;""",
)
open(test, "w").write(t)
print("row 12 edited")
