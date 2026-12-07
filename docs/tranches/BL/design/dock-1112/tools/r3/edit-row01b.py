# edit-row01b.py <capsule.css>: round 3's B2 on row 01, without an alias cycle. The card's
# growing corner is a private property on a card capsule dock only; the dock's own plate
# rests on it (its cut cap included), and the capsule's plate takes it on its trailing
# corners. The root's rest corner, the folded face and the seam are untouched.
import sys

p = sys.argv[1]
s = open(p).read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:60], s.count(a))
    s = s.replace(a, b)


rep("""    /* The dock's own corner, which both plates take on their outer corners: the rest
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
    /* The dock's own plate rests an overflowing run's cut cap there too (run.css's
       keyframes leave from `--dock-cap-rest`), so on a card the cap leaves from the
       corner the card shows on each frame of the morph, not from the open card's. Set on
       this plate alone: the folded face and the seam keep the root's rest corner. */
    .glass-dock[data-capsule] > .dock-plate {
        --dock-cap-rest: var(--_dock-capsule-lead);
    }
""", """    /* The dock's own corner, which both plates take on their outer corners, is the rest
       corner (`--dock-cap-rest`, run.css). On a card dock it is the corner that grows
       from the folded pill's to the card's with the scalar, as the root's does
       (shell.css), and the dock's own plate rests on it, so an overflowing run's cut
       cap, whose keyframes leave from the rest corner, leaves from the corner the card
       shows on each frame of the morph. Set on that plate alone: the folded face and the
       seam keep the root's rest corner. */
    .glass-dock[data-capsule].shape-card {
        --_dock-capsule-lead: calc(
            var(--radius-pill) + (var(--dock-card-radius) - var(--radius-pill)) *
                var(--dock-expand-t, 1)
        );
    }
    .glass-dock[data-capsule].shape-card > .dock-plate {
        --dock-cap-rest: var(--_dock-capsule-lead);
    }
""")
rep("""        border-radius: calc(var(--_dock-capsule-lead) / var(--_dock-capsule-m)) /
            var(--_dock-capsule-lead);""", """        border-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m)) /
            var(--dock-cap-rest);""")
rep("""        border-radius: var(--_dock-capsule-lead) /
            calc(var(--_dock-capsule-lead) / var(--_dock-capsule-m));""", """        border-radius: var(--dock-cap-rest) /
            calc(var(--dock-cap-rest) / var(--_dock-capsule-m));""")
rep("""        border-start-end-radius: var(--_dock-capsule-lead);
        border-end-end-radius: var(--_dock-capsule-lead);""", """        border-start-end-radius: var(--_dock-capsule-lead, var(--dock-cap-rest));
        border-end-end-radius: var(--_dock-capsule-lead, var(--dock-cap-rest));""")
rep("""        border-end-start-radius: var(--_dock-capsule-lead);
        border-end-end-radius: var(--_dock-capsule-lead);""", """        border-end-start-radius: var(--_dock-capsule-lead, var(--dock-cap-rest));
        border-end-end-radius: var(--_dock-capsule-lead, var(--dock-cap-rest));""")
open(p, "w").write(s)
print("ok")
