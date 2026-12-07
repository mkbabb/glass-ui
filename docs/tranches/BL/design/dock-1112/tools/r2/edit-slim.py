# edit-slim.py <tree>: the capsule's mechanical slim. run.css's four cut-cap keyframe
# sets read the capsule's two factors (the morph-axis scale m and the seam), each 1 where
# no capsule sets it, so capsule.css's four copies and the rules that name them go; and
# the capsule's run clip length is declared once for both axes.
import re, sys
t = sys.argv[1]
p = f"{t}/src/components/dock/styles/run.css"
s = open(p).read()
kf_old = s[s.index("@keyframes gl-dock-cap-inline-start {"):s.index("/* The run's clip, on the plate's timeline")]
kf_new = """@keyframes gl-dock-cap-inline-start {
    from {
        border-start-start-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m, 1))
            var(--dock-cap-rest);
        border-end-start-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m, 1))
            var(--dock-cap-rest);
    }
    to {
        border-start-start-radius: calc(var(--dock-cap-cut) / var(--_dock-capsule-m, 1))
            var(--dock-cap-cut);
        border-end-start-radius: calc(var(--dock-cap-cut) / var(--_dock-capsule-m, 1))
            var(--dock-cap-cut);
    }
}

@keyframes gl-dock-cap-inline-end {
    from {
        border-start-end-radius: calc(var(--dock-cap-rest) * var(--_dock-capsule-seam, 1) / var(--_dock-capsule-m, 1))
            calc(var(--dock-cap-rest) * var(--_dock-capsule-seam, 1));
        border-end-end-radius: calc(var(--dock-cap-rest) * var(--_dock-capsule-seam, 1) / var(--_dock-capsule-m, 1))
            calc(var(--dock-cap-rest) * var(--_dock-capsule-seam, 1));
    }
    to {
        border-start-end-radius: calc(var(--dock-cap-cut) * var(--_dock-capsule-seam, 1) / var(--_dock-capsule-m, 1))
            calc(var(--dock-cap-cut) * var(--_dock-capsule-seam, 1));
        border-end-end-radius: calc(var(--dock-cap-cut) * var(--_dock-capsule-seam, 1) / var(--_dock-capsule-m, 1))
            calc(var(--dock-cap-cut) * var(--_dock-capsule-seam, 1));
    }
}

@keyframes gl-dock-cap-block-start {
    from {
        border-start-start-radius: var(--dock-cap-rest)
            calc(var(--dock-cap-rest) / var(--_dock-capsule-m, 1));
        border-start-end-radius: var(--dock-cap-rest)
            calc(var(--dock-cap-rest) / var(--_dock-capsule-m, 1));
    }
    to {
        border-start-start-radius: var(--dock-cap-cut)
            calc(var(--dock-cap-cut) / var(--_dock-capsule-m, 1));
        border-start-end-radius: var(--dock-cap-cut)
            calc(var(--dock-cap-cut) / var(--_dock-capsule-m, 1));
    }
}

@keyframes gl-dock-cap-block-end {
    from {
        border-end-start-radius: calc(var(--dock-cap-rest) * var(--_dock-capsule-seam, 1))
            calc(var(--dock-cap-rest) * var(--_dock-capsule-seam, 1) / var(--_dock-capsule-m, 1));
        border-end-end-radius: calc(var(--dock-cap-rest) * var(--_dock-capsule-seam, 1))
            calc(var(--dock-cap-rest) * var(--_dock-capsule-seam, 1) / var(--_dock-capsule-m, 1));
    }
    to {
        border-end-start-radius: calc(var(--dock-cap-cut) * var(--_dock-capsule-seam, 1))
            calc(var(--dock-cap-cut) * var(--_dock-capsule-seam, 1) / var(--_dock-capsule-m, 1));
        border-end-end-radius: calc(var(--dock-cap-cut) * var(--_dock-capsule-seam, 1))
            calc(var(--dock-cap-cut) * var(--_dock-capsule-seam, 1) / var(--_dock-capsule-m, 1));
    }
}

"""
s = s.replace(kf_old, kf_new)
c_old = """   `--dock-cap-rest`/`--dock-cap-cut`, so retargeting a shape is a token line and never
   a keyframe edit. */"""
c_new = """   `--dock-cap-rest`/`--dock-cap-cut`, so retargeting a shape is a token line and never
   a keyframe edit. On a capsule dock (capsule.css) the plate's trailing end is the seam,
   so its radii take the seam factor, and mid-morph every radius on the morph axis is
   counter-scaled by the plate's own scale m; both are 1 on any other dock. */"""
assert c_old in s
s = s.replace(c_old, c_new)
open(p, "w").write(s)

p = f"{t}/src/components/dock/styles/capsule.css"
s = open(p).read()
cut_rules = s[s.index("    /* THE CUT CAP ON THE DOCK'S OWN PLATE."):s.index("    /* ── THE CAPSULE'S PLATE ──")]
s = s.replace(cut_rules, """    /* THE CUT CAP ON THE DOCK'S OWN PLATE is run.css's: its keyframes take the seam on the
       trailing arm and m on the morph axis, so an overflowing run's cut cap neither
       fights the neck nor steps at the settle. */

""")
s = s[:s.index("/* The cut cap's keyframes for the dock's own plate beside a capsule")].rstrip() + "\n"

clip_h = """    .glass-dock[data-capsule][data-morphing]:not(.vertical):not(:has(.is-press-keepalive))
        > .dock-controls
        > .dock-layers
        > .dock-run {
        --_dock-capsule-run-clip: max(
            0px,
            calc(
                var(--dock-capsule-clip, 0px) + var(--dock-capsule-reach, 0px) *
                    (1 - var(--dock-size-scale, 1)) + var(--_dock-capsule-gap) *
                    var(--_dock-capsule-part) + var(--dock-run-inset, 0px)
            )
        );
        clip-path: inset(-100vmax var(--_dock-capsule-run-clip) -100vmax -100vmax);
    }"""
assert clip_h in s
s = s.replace(clip_h, """    .glass-dock[data-capsule][data-morphing]:not(:has(.is-press-keepalive))
        > .dock-controls
        > .dock-layers
        > .dock-run {
        --_dock-capsule-run-clip: max(
            0px,
            calc(
                var(--dock-capsule-clip, 0px) + var(--dock-capsule-reach, 0px) *
                    (1 - var(--dock-size-scale, 1)) + var(--_dock-capsule-gap) *
                    var(--_dock-capsule-part) + var(--dock-run-inset, 0px)
            )
        );
    }
    .glass-dock[data-capsule][data-morphing]:not(.vertical):not(:has(.is-press-keepalive))
        > .dock-controls
        > .dock-layers
        > .dock-run {
        clip-path: inset(-100vmax var(--_dock-capsule-run-clip) -100vmax -100vmax);
    }""")
clip_v = """        > .dock-run {
        --_dock-capsule-run-clip: max(
            0px,
            calc(
                var(--dock-capsule-clip, 0px) + var(--dock-capsule-reach, 0px) *
                    (1 - var(--dock-size-scale, 1)) + var(--_dock-capsule-gap) *
                    var(--_dock-capsule-part) + var(--dock-run-inset, 0px)
            )
        );
        clip-path: inset(-100vmax -100vmax var(--_dock-capsule-run-clip) -100vmax);"""
assert clip_v in s
s = s.replace(clip_v, """        > .dock-run {
        clip-path: inset(-100vmax -100vmax var(--_dock-capsule-run-clip) -100vmax);""")
open(p, "w").write(s)
